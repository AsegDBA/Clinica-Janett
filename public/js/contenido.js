/* ============================================================
   CONTENIDO DE LA PÁGINA  (edite aquí textos e imágenes)
   - Las fotos van en img/servicios/ y img/casos/ (nombres sin acentos).
   - "claves": palabras con las que el asistente reconoce cada tema (sin acentos).
   ============================================================ */
const proc = (titulo, descripcion, imagen) => ({ titulo, descripcion, imagen: 'img/servicios/' + imagen });
const ben  = (texto, icono) => ({ texto, icono });

const SITIO = {
  servicios: [
    { id: 'rehabilitacion', titulo: 'Rehabilitación oral', icono: 'tooth', corta: 'Recupera la función y apariencia de tus dientes.',
      descripcion: 'Cuidado, mantenimiento y restauración de piezas dentales (preventivo, estético y avanzado).',
      imagen: 'img/servicios/rehabilitacion-completa.jpg',
      beneficios: [ben('Apoya el cuidado bucal', 'shield'), ben('Contribuye a una mejor apariencia', 'smile'), ben('Ayuda a mantener la función dental', 'tooth')],
      procedimientos: [proc('Limpieza dental', 'Higiene profesional.', 'limpieza-dental.jpg'), proc('Blanqueamiento', 'Mejora el color.', 'blanqueamiento-dental.jpg'),
                       proc('Resinas premium', 'Alta estética.', 'resinas-premium.jpg'), proc('Resinas', 'Convencional.', 'resinas-dentales.jpg')],
      claves: ['rehabilitacion', 'limpieza', 'blanqueamiento', 'resina', 'resinas'],
      respuesta: '¡Por supuesto! En rehabilitación oral te ayudamos a devolverle la salud y belleza a tu sonrisa. Hacemos limpiezas profundas, resinas estéticas y blanqueamientos fabulosos.',
      relacionados: ['caso-05', 'caso-01'] },
    { id: 'implantes', titulo: 'Implantes dentales', icono: 'implant', corta: 'Soluciones para reemplazar piezas dentales ausentes.',
      descripcion: 'Raíces artificiales de titanio biocompatible para recuperar la función masticatoria.',
      imagen: 'img/servicios/implantes-dentales.jpg',
      beneficios: [ben('Aspecto natural', 'sparkle'), ben('Evita pérdida ósea', 'shield'), ben('Alta durabilidad', 'clock')],
      procedimientos: [proc('Implante individual', 'Sustitución fija.', 'implante-individual.jpg'), proc('Puente', 'Varias piezas.', 'puente-sobre-implantes.jpg'),
                       proc('Regeneración ósea', 'Preparación previa.', 'regeneracion-osea.jpg'), proc('Rehabilitación', 'Arcada completa.', 'rehabilitacion-completa.jpg')],
      claves: ['implante', 'implantes', 'titanio', 'puente', 'regeneracion'],
      respuesta: '¡Excelente pregunta! Con nuestros implantes dentales recuperas la seguridad al comer y sonreír. Son piezas de titanio muy seguras y con un acabado súper natural.',
      relacionados: ['caso-05', 'doctora'] },
    { id: 'estetica', titulo: 'Estética dental', icono: 'sparkle', corta: 'Mejora la apariencia de tu sonrisa.',
      descripcion: 'Tratamientos avanzados para armonizar la forma y coloración de tus dientes.',
      imagen: 'img/servicios/estetica-dental.jpg',
      beneficios: [ben('Sonrisa brillante', 'sparkle'), ben('Mayor confianza', 'smile'), ben('Corrección visual', 'check')],
      procedimientos: [proc('Carillas', 'Láminas estéticas.', 'carillas-porcelana.jpg'), proc('Blanqueamiento LED', 'Aclaramiento rápido.', 'blanqueamiento-led.jpg'),
                       proc('Diseño digital', 'Planificación previa.', 'diseno-sonrisa-digital.jpg'), proc('Contorneado', 'Bordes regulares.', 'contorneado-dental.jpg')],
      claves: ['estetica', 'carilla', 'carillas', 'sonrisa', 'contorneado', 'led', 'diseno'],
      respuesta: '¡Me encanta este tratamiento! En estética dental diseñamos la sonrisa de tus sueños con carillas de alta gama, blanqueamiento LED y armonización dental personalizada.',
      relacionados: ['caso-02', 'caso-01'] },
    { id: 'ortodoncia', titulo: 'Ortodoncia', icono: 'braces', corta: 'Tratamientos para alinear tus dientes.', claves: ['ortodoncia', 'brackets', 'frenos', 'alinear'], respuesta: '¡Sí! Contamos con tratamientos modernos de ortodoncia para alinear tus dientes y conseguir una mordida perfecta y armoniosa.', relacionados: ['caso-03'] },
    { id: 'periodoncia', titulo: 'Periodoncia', icono: 'gum', corta: 'Cuidado de encías y tejidos de soporte.', claves: ['periodoncia', 'encia', 'encias', 'sarro'], respuesta: '¡Cuidamos mucho tus encías! La periodoncia mantiene la base de tus dientes sana, fuerte y libre de molestias o sangrado.', relacionados: ['caso-04'] },
    { id: 'operatoria', titulo: 'Operatoria dental', icono: 'magnify', corta: 'Limpieza, blanqueamiento y restauraciones.', claves: ['operatoria', 'caries'], respuesta: '¡Claro que sí! Con operatoria dental eliminamos caries y dejamos tus dientes impecables y protegidos con materiales estéticos.', relacionados: ['rehabilitacion'] },
    { id: 'protesis', titulo: 'Prótesis dentales', icono: 'denture', corta: 'Soluciones removibles para recuperar tu sonrisa.', claves: ['protesis', 'dentadura'], respuesta: '¡Por supuesto! Nuestras prótesis dentales están diseñadas para darte la mayor comodidad, confianza y funcionalidad todos los días.', relacionados: ['caso-05'] },
    { id: 'otros', titulo: 'Otros procedimientos', icono: 'tools', corta: 'Tratamientos complementarios según tu necesidad.', claves: ['endodoncia', 'extraccion', 'conductos'], respuesta: '¡Con gusto! Ofrecemos endodoncias, extracciones y soluciones integrales con un trato súper cálido y sin dolor.', relacionados: ['doctora'] }
  ],

  casos: [
    { id: 'caso-01', numero: '01', area: 'ESTÉTICA DENTAL', categoria: 'Otros casos', titulo: 'Blanqueamiento Dental',
      resumen: 'Evaluación profesional para pacientes con pigmentación amarillenta por café o té. Se revisa el estado del esmalte y encías.',
      tratamiento: 'Procedimiento clínico controlado para reducir la sensibilidad y aclarar el tono dental.',
      fases: [['Evaluación', 'Valoración del color dental'], ['Tratamiento', 'Procedimiento profesional'], ['Seguimiento', 'Cuidados posteriores']],
      claves: ['blanqueamiento', 'manchas', 'cafe', 'amarillo', 'amarillentos'], respuesta: 'Este es nuestro caso de blanqueamiento dental: evaluación del esmalte y encías, y un procedimiento controlado para aclarar el tono reduciendo la sensibilidad.', relacionados: ['estetica', 'caso-02'] },
    { id: 'caso-02', numero: '02', area: 'ALTA ESTÉTICA', categoria: 'Diseño de sonrisa', titulo: 'Diseño de Sonrisa con Carillas Cerámicas',
      resumen: 'Solución para espacios interdentales e irregularidades en los bordes.',
      tratamiento: 'Análisis de proporciones dentales y colocación de carillas de disilicato de litio.',
      fases: [['Planeación', 'Escaneo y Visagismo Facial'], ['Mock-Up', 'Prueba Estética en Boca'], ['Restauración', 'Carillas Cerámicas']],
      claves: ['carillas', 'ceramicas', 'sonrisa', 'espacios', 'visagismo', 'disilicato'], respuesta: 'Este es un caso de diseño de sonrisa con carillas cerámicas de disilicato de litio, con escaneo, visagismo facial y prueba estética en boca.', relacionados: ['estetica', 'caso-01'] },
    { id: 'caso-03', numero: '03', area: 'ORTODONCIA', categoria: 'Ortodoncia', titulo: 'Ortodoncia de Autoligado Pasivo',
      resumen: 'Corrección de apiñamiento dental severo y alteración de mordida.',
      tratamiento: 'Aparatología de autoligado pasivo y controles periódicos para guiar el movimiento.',
      fases: [['Valoración', 'Evaluación y Diagnóstico'], ['Tratamiento', 'Alineación Dental'], ['Seguimiento', 'Control y Retención']],
      claves: ['ortodoncia', 'brackets', 'autoligado', 'apinamiento', 'mordida'], respuesta: 'Este es un caso de ortodoncia de autoligado pasivo para corregir apiñamiento severo y alteración de mordida, con controles periódicos.', relacionados: ['ortodoncia', 'doctora'] },
    { id: 'caso-04', numero: '04', area: 'SALUD DE ENCÍAS', categoria: 'Otros casos', titulo: 'Rehabilitación Periodontal y Plastia Gingival',
      resumen: 'Atención a pacientes con sangrado gingival y alteraciones en el contorno de encías.',
      tratamiento: 'Control de placa, raspado y alisado radicular, valorando plastia gingival.',
      fases: [['Diagnóstico', 'Periodontograma Clínico'], ['Tratamiento', 'Raspado y Alisado Radicular'], ['Seguimiento', 'Mantenimiento Periodontal']],
      claves: ['encias', 'sangrado', 'periodontal', 'plastia', 'gingival', 'raspado'], respuesta: 'Este es un caso de rehabilitación periodontal: control de placa, raspado y alisado radicular, valorando plastia gingival.', relacionados: ['periodoncia', 'doctora'] },
    { id: 'caso-05', numero: '05', area: 'FUNCIÓN Y PRÓTESIS', categoria: 'Rehabilitación oral', titulo: 'Rehabilitación Oral Integral Libre de Metal',
      resumen: 'Pacientes con bruxismo, desgaste dental severo y restauraciones antiguas.',
      tratamiento: 'Restablecimiento oclusal mediante coronas de zirconia, incrustaciones y guardas oclusales.',
      fases: [['Diagnóstico', 'Evaluación y Planificación'], ['Tratamiento', 'Restauración y Adaptación'], ['Seguimiento', 'Restauración Definitiva']],
      claves: ['bruxismo', 'rechino', 'zirconia', 'desgaste', 'coronas', 'incrustaciones', 'guarda', 'oclusal'], respuesta: 'Este es un caso de rehabilitación oral integral libre de metal para bruxismo y desgaste severo, con coronas de zirconia, incrustaciones y guardas oclusales.', relacionados: ['rehabilitacion', 'implantes'] }
  ],

  doctora: {
    id: 'doctora', titulo: 'Dra. Janet', subtitulo: 'Cirujano Dentista · Odontología Integral Estética',
    descripcion: 'Mi compromiso es brindar una atención odontológica profesional, cercana y personalizada, orientada al cuidado, restauración y rehabilitación de la sonrisa de cada paciente.',
    credenciales: [['cap', 'Egresada de la Universidad Autónoma Benito Juárez de Oaxaca (UABJO)'], ['cert', 'Cédula profesional 9240210 (Registrada en 2015)'], ['pin', 'Práctica profesional en Oaxaca de Juárez, Oaxaca']],
    filosofia: 'Cada paciente es único. Por ello, la atención comienza con una valoración profesional, una explicación clara de las alternativas de tratamiento y un seguimiento continuo para lograr resultados funcionales y estéticos.',
    claves: ['doctora', 'dentista', 'janet', 'jaanett', 'cedula', 'quien', 'estudio', 'universidad', 'filosofia'],
    respuesta: '¡La Dra. Janet es encantadora y súper profesional! Es Cirujano Dentista egresada de la UABJO, especializada en odontología integral estética y con una gran pasión por cuidar tu sonrisa.', relacionados: ['contacto', 'caso-02'] },

  contacto: {
    id: 'contacto', titulo: 'Contacto', ubicacion: 'Oaxaca de Juárez, Oaxaca', telefono: 'Por definir', correo: 'Por definir', horarios: 'Por definir',
    claves: ['donde', 'ubicacion', 'ubicados', 'direccion', 'horario', 'telefono', 'whatsapp', 'correo', 'cita', 'agendar', 'contacto'],
    respuesta: '¡Nos encantará recibirte! Nos ubicamos en Oaxaca de Juárez, Oaxaca. Aquí tienes todos nuestros datos para que agendes tu cita cuando gustes.', relacionados: ['doctora'] },

  legal: [
    { id: 'privacidad', titulo: 'Aviso de privacidad', texto: 'Contenido pendiente de publicación.' },
    { id: 'terminos', titulo: 'Términos y condiciones', texto: 'Contenido pendiente de publicación.' },
    { id: 'cookies', titulo: 'Política de cookies', texto: 'Contenido pendiente de publicación.' }
  ]
};

// Convierte las fases [etapa, título] en objetos con su imagen: img/casos/caso-0N-fase-K.jpg
SITIO.casos.forEach(c => { c.fases = c.fases.map(([etapa, titulo], i) => ({ etapa, titulo, imagen: `img/casos/caso-${c.numero}-fase-${i + 1}.jpg` })); });
window.SITIO = SITIO;
