/* ============================================================
   CONFIGURACIÓN DEL AVATAR 3D  (edite aquí)
   ============================================================ */
window.CONFIG_AVATAR = {
  // Clave de Google Cloud Text-to-Speech (opcional). Con clave: voz natural y boca sincronizada con precisión.
  // Sin clave (''): usa la síntesis de voz del navegador (priorizando voces neuronales de Microsoft / Edge en español de México).
  // IMPORTANTE: no suba esta clave a internet; solo úsela en su computadora.
  googleTtsKey: '',
  voz: 'es-MX-DaliaNeural',     // Voz activa por defecto
  vocesDisponibles: [
    { id: 'es-MX-DaliaNeural', nombre: 'Dalia (México - Alegre y Natural)' },
    { id: 'es-US-PalomaNeural', nombre: 'Paloma (Latinoamérica - Cálida)' },
    { id: 'es-CO-SalomeNeural', nombre: 'Salomé (Colombia - Amable)' },
    { id: 'es-ES-ElviraNeural', nombre: 'Elvira (España - Formal)' },
    { id: 'es-AR-ElenaNeural', nombre: 'Elena (Argentina - Suave)' },
    { id: 'piper-claude', nombre: 'Claude (México - Local, sin internet ni límites)' }
  ],
  idioma: 'es-MX',            // Idioma principal: Español (México)
  modelo: `${window.APP_BASE_URL}avatars/asistente.glb`,   // tu personaje en .glb (VRoid). '' = usar el personaje creado con código. Necesita iniciar.bat
  estilo: 'animado',          // 'animado' = personaje caricatura (por defecto) · 'realista' = modelo avatars/mpfb.glb (requiere iniciar.bat)
  avatar: `${window.APP_BASE_URL}avatars/mpfb.glb`, // modelo 3D (necesita blendshapes ARKit + visemas)
  acercar: -1.15,   // acercamiento de la cámara (más negativo = más cerca; antes -0.8)
  cameraX: 0, cameraY: 0.12,     // desplazamiento de la cámara (para centrar la cara)
  calidad: 2,                 // nitidez (1 = normal, 2 = alta; más alto pesa más)
  uniforme: '#2f9e8f',        // color de la ropa ('' = ropa original). Ej.: blanco '#f4f7f9', verde quirúrgico '#2f9e8f', azul '#35a6b8'
  vista: 'upper'               // encuadre: 'head' (solo cara), 'upper' (busto), 'mid', 'full'
};

/* ============================================================
   ASISTENTE · respuestas automáticas
   false = el asistente todavía NO responde las preguntas (solo avisa que está en entrenamiento).
   true  = clasifica con el modelo TensorFlow.js y usa respuestas existentes del sitio.
   ============================================================ */
window.CONFIG_ASISTENTE = { respuestas: true };

/* ============================================================
   FONDO · figuras dentales que flotan
   cantidad: cuántas hay a la vez (en pantalla de 1280 px de ancho; más grande = más)
   figuras:  qué tan seguido sale cada una. 0 = no sale · 1 = normal · 3 = tres veces más seguido
   ============================================================ */
window.CONFIG_FONDO = {
  cantidad: 22,
  figuras: { diente: 4, cepillo: 4, brillo: 1, espejo: 0.5, escudo: 0.5 }
};
