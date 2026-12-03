const STOPWORDS = new Set([
  'a',
  'al',
  'de',
  'del',
  'el',
  'la',
  'las',
  'los',
  'un',
  'una',
  'unos',
  'unas',
  'y',
  'o',
  'en',
  'por',
  'para',
  'con',
  'se',
  'su',
  'sus',
  'es',
  'son',
]);

const SERVICIO_POR_TEMA = {
  blanqueamiento: 'rehabilitacion',
  carillas: 'estetica',
  diseno_sonrisa: 'estetica',
  implantes: 'implantes',
  limpieza: 'rehabilitacion',
  operatoria: 'operatoria',
  ortodoncia: 'ortodoncia',
  periodoncia: 'periodoncia',
  protesis: 'protesis',
  rehabilitacion: 'rehabilitacion',
  resinas: 'rehabilitacion',
};

const TEMAS_DOCTORA = new Set([
  'cedula_profesional',
  'equipo',
  'filosofia_atencion',
  'formacion_academica',
  'identidad_doctora',
  'trayectoria_profesional',
]);

const TEMAS_CONTACTO = new Set([
  'accesibilidad',
  'citas',
  'correo',
  'estacionamiento',
  'horarios',
  'medios_contacto',
  'ruta',
  'telefono',
  'ubicacion',
  'ubicacion_practica',
  'valoracion',
  'whatsapp',
]);

const ANCLAS_CLINICA = new Set([
  'agendar',
  'blanqueamiento',
  'brackets',
  'carilla',
  'carillas',
  'cita',
  'citas',
  'contacto',
  'dentales',
  'dentista',
  'dentistas',
  'servicios',
  'diente',
  'dientes',
  'doctora',
  'endodoncia',
  'encias',
  'estetica',
  'implante',
  'implantes',
  'limpieza',
  'limpiezas',
  'muela',
  'muelas',
  'odontologia',
  'odontologica',
  'odontologicas',
  'odontologo',
  'odontologos',
  'ortodoncia',
  'ortodonsia',
  'periodoncia',
  'protesis',
  'rehabilitacion',
  'resina',
  'resinas',
  'sonrisa',
  'telefono',
  'tratamiento',
  'tratamientos',
  'ubicacion',
  'valoracion',
  'whatsapp',
]);

const TERMINOS_PRECIO = new Set([
  'cobran',
  'costo',
  'costos',
  'cuesta',
  'cuestan',
  'precio',
  'precios',
  'tarifa',
  'tarifas',
]);

let tensorflowPromise;
let modelosPromise;

function cargarTensorflow() {
  if (!tensorflowPromise) {
    tensorflowPromise = import('@tensorflow/tfjs');
  }
  return tensorflowPromise;
}

async function cargarJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`No se pudo cargar ${url}: HTTP ${response.status}`);
  }
  return response.json();
}

function validarArtefactos(metadata, vocabulario, modelos) {
  if (
    metadata.representacion !== 'bag_of_words_binario' ||
    metadata.normalizacion !== 'minusculas_sin_acentos_stopwords_controladas'
  ) {
    throw new Error('La representación o normalización del modelo no es compatible.');
  }
  if (!Array.isArray(vocabulario) || vocabulario.length !== metadata.vocabulario_size) {
    throw new Error('El vocabulario no coincide con los metadatos del modelo.');
  }

  for (const nombre of ['dominio', 'tema', 'intencion']) {
    const etiquetas = metadata.labels && metadata.labels[nombre];
    const forma = modelos[nombre].outputs[0].shape;
    if (!Array.isArray(etiquetas) || etiquetas.length !== forma[forma.length - 1]) {
      throw new Error(`Las etiquetas de ${nombre} no coinciden con la salida del modelo.`);
    }
  }
}

async function cargarModelos() {
  const tf = await cargarTensorflow();
  await tf.ready();
  const baseUrl = import.meta.env.BASE_URL;

  const [metadata, vocabulario, dominio, tema, intencion] = await Promise.all([
    cargarJson(`${baseUrl}modelo/metadata.json`),
    cargarJson(`${baseUrl}modelo/vocabulario.json`),
    tf.loadLayersModel(`${baseUrl}modelo/dominio/model.json`),
    tf.loadLayersModel(`${baseUrl}modelo/tema/model.json`),
    tf.loadLayersModel(`${baseUrl}modelo/intencion/model.json`),
  ]);
  const modelos = { dominio, tema, intencion };
  validarArtefactos(metadata, vocabulario, modelos);

  return { tf, metadata, vocabulario, modelos };
}

function obtenerModelos() {
  if (!modelosPromise) {
    modelosPromise = cargarModelos().catch((error) => {
      modelosPromise = null;
      throw error;
    });
  }
  return modelosPromise;
}

function tokenizar(texto) {
  return String(texto)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¿?¡!.,;:()[\]{}"'“”‘’/\\|@#$%^&*_+=<>~-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .filter((token) => !STOPWORDS.has(token));
}

async function predecir(modelo, tensor, etiquetas, nombre) {
  let salida;
  try {
    salida = modelo.predict(tensor);
    if (Array.isArray(salida)) {
      salida.forEach((tensorSalida) => tensorSalida.dispose());
      throw new Error(`El modelo ${nombre} produjo más de una salida.`);
    }

    const probabilidades = await salida.data();
    if (probabilidades.length !== etiquetas.length) {
      throw new Error(`La salida del modelo ${nombre} no coincide con sus etiquetas.`);
    }

    let indice = 0;
    for (let i = 1; i < probabilidades.length; i += 1) {
      if (probabilidades[i] > probabilidades[indice]) indice = i;
    }
    return etiquetas[indice];
  } finally {
    if (salida && !Array.isArray(salida)) salida.dispose();
  }
}

function respuestaSinContenido(clasificacion) {
  if (clasificacion.dominio === 'privacidad_legal') {
    return {
      area: 'otro',
      texto: 'El contenido del aviso de privacidad aún está pendiente de publicación en el sitio. No puedo confirmar detalles adicionales.',
    };
  }

  return {
    area: 'otro',
    texto: 'No encontré información confirmada sobre ese tema en el sitio. Consulta la sección de contacto o solicita orientación directamente con la clínica.',
  };
}

function responderFueraDeAlcance() {
  return {
    area: 'otro',
    texto: 'Puedo ayudarte con información odontológica y de la clínica, pero no con temas ajenos como tecnología o clima.',
  };
}

function responderSobrePrecios(sitio) {
  return {
    area: 'contacto',
    item: sitio.contacto,
    texto: 'La página presenta servicios como ortodoncia, blanqueamiento y rehabilitación oral, pero no publica precios. Revisa Contacto para solicitar una valoración.',
  };
}

function responderConContenido(clasificacion, sitio) {
  const idServicio = SERVICIO_POR_TEMA[clasificacion.tema];
  if (idServicio) {
    const item = sitio.servicios.find((servicio) => servicio.id === idServicio);
    if (item && item.respuesta) {
      return { area: 'servicios', item, texto: item.respuesta };
    }
  }

  if (clasificacion.tema === 'odontologia_general') {
    return {
      area: 'contacto',
      texto: 'El dolor dental requiere una valoración profesional; no puedo determinar el tratamiento por chat. Revisa la sección Contacto para solicitarla.',
    };
  }

  if (TEMAS_DOCTORA.has(clasificacion.tema) && sitio.doctora && sitio.doctora.respuesta) {
    return { area: 'nosotros', item: sitio.doctora, texto: sitio.doctora.respuesta };
  }

  if (TEMAS_CONTACTO.has(clasificacion.tema) || clasificacion.intencion === 'solicitar_cita') {
    const texto = ['ruta', 'ubicacion', 'ubicacion_practica'].includes(clasificacion.tema)
      ? 'La información disponible indica Oaxaca de Juárez, Oaxaca. Puedes revisar la sección Contacto para más detalles.'
      : 'Para solicitar una valoración o confirmar teléfono, correo y horarios, revisa la sección Contacto; algunos de esos datos aún no están publicados.';
    return { area: 'contacto', item: sitio.contacto, texto };
  }

  return respuestaSinContenido(clasificacion);
}

export async function responderConModelo(texto, sitio = window.SITIO) {
  if (!sitio || !Array.isArray(sitio.servicios)) {
    throw new Error('No está disponible el contenido del sitio para responder.');
  }

  const { tf, metadata, vocabulario, modelos } = await obtenerModelos();
  const indices = new Map(vocabulario.map((palabra, indice) => [palabra, indice]));
  const vector = new Array(vocabulario.length).fill(0);
  for (const token of new Set(tokenizar(texto))) {
    const indice = indices.get(token);
    if (indice !== undefined) vector[indice] = 1;
  }

  const tensor = tf.tensor2d([vector], [1, vocabulario.length]);
  try {
    const clasificacion = {};
    for (const nombre of ['dominio', 'tema', 'intencion']) {
      clasificacion[nombre] = await predecir(
        modelos[nombre],
        tensor,
        metadata.labels[nombre],
        nombre
      );
    }
    const tokens = tokenizar(texto);
    if (!tokens.some((token) => ANCLAS_CLINICA.has(token))) {
      return responderFueraDeAlcance();
    }
    if (tokens.some((token) => TERMINOS_PRECIO.has(token))) {
      return responderSobrePrecios(sitio);
    }
    return responderConContenido(clasificacion, sitio);
  } finally {
    tensor.dispose();
  }
}
