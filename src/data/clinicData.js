// src/data/clinicData.js
// Información clínica sintetizada de Clínica Dra. Janet

export const doctoraData = {
  id: 'doctora',
  titulo: 'Dra. Janet',
  subtitulo: 'Cirujano Dentista · Odontología Integral Estética',
  descripcion:
    'Atención odontológica profesional, cercana y personalizada, enfocada en el cuidado, restauración y rehabilitación funcional y estética de tu sonrisa.',
  filosofia:
    'Cada paciente es único: iniciamos con una valoración clara, explicamos con honestidad cada alternativa y damos seguimiento continuo a tu tratamiento.',
  imagen:
    'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=900&q=85',
  credenciales: [
    {
      id: 'uabjo',
      etiqueta: 'Formación Académica',
      texto: 'Egresada de la UABJO (Oaxaca)',
    },
    {
      id: 'cedula',
      etiqueta: 'Registro Oficial',
      texto: 'Cédula Profesional 9240210 (2015)',
    },
    {
      id: 'ubicacion',
      etiqueta: 'Práctica Clínica',
      texto: 'Oaxaca de Juárez, Oaxaca',
    },
  ],
  compromisos: [
    'Atención personalizada',
    'Calidad en cada tratamiento',
    'Información clara y honesta',
    'Seguimiento clínico continuo',
  ],
  areasAtencion: [
    'Odontología general',
    'Odontología estética',
    'Ortodoncia',
    'Endodoncia',
    'Implantología',
    'Rehabilitación oral',
    'Periodoncia',
    'Operatoria dental',
  ],
};

export const instalacionesData = [
  {
    id: 'recepcion',
    numero: '01',
    titulo: 'Interior y Recepción',
    categoria: 'Bienvenida',
    descripcion: 'Sala confortable pensada para que tu visita inicie con tranquilidad.',
    imagen:
      'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'consultorio',
    numero: '02',
    titulo: 'Consultorio Clínico',
    categoria: 'Confort',
    descripcion: 'Unidad dental ergonómica e iluminación clínica para procedimientos seguros.',
    imagen:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'equipo',
    numero: '03',
    titulo: 'Equipo Especializado',
    categoria: 'Precisión',
    descripcion: 'Instrumental rotatorio moderno y trato humano en cada etapa.',
    imagen:
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'instalaciones',
    numero: '04',
    titulo: 'Bioseguridad e Higiene',
    categoria: 'Esterilización',
    descripcion: 'Protocolos estrictos de desinfección y control clínico en cada consulta.',
    imagen:
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=800&q=80',
  },
];

export const tecnologia3DData = [
  {
    id: 'escaneo-visagismo',
    paso: '01',
    etiqueta: 'Planeación 3D',
    titulo: 'Escaneo y Visagismo Facial',
    descripcion: 'Estudio digital de proporciones dentales y faciales sin moldes incómodos.',
  },
  {
    id: 'mockup-sonrisa',
    paso: '02',
    etiqueta: 'Simulación',
    titulo: 'Diseño Digital y Mock-Up',
    descripcion: 'Prueba estética directamente en boca para visualizar tu sonrisa antes de iniciar.',
  },
  {
    id: 'materiales-ceramica',
    paso: '03',
    etiqueta: 'Alta Estética',
    titulo: 'Disilicato de Litio y Zirconia',
    descripcion: 'Cerámicas libres de metal, biocompatibles y con translucidez natural.',
  },
  {
    id: 'implantologia-precisa',
    paso: '04',
    etiqueta: 'Diagnóstico',
    titulo: 'Rehabilitación Oclusal',
    descripcion: 'Valoración milimétrica de mordida, encías y soporte óseo para resultados duraderos.',
  },
];

export const especialidadesDetalladas = [
  {
    slug: 'ortodoncia-invisible',
    id: 'ortodoncia',
    navTitle: 'Ortodoncia Invisible',
    titulo: 'Ortodoncia Invisible y Autoligado',
    corta: 'Alineación dental discreta y corrección funcional de tu mordida.',
    descripcion:
      'Alineadores transparentes y ortodoncia de autoligado pasivo para corregir el apiñamiento con menor fricción y citas ágiles.',
    imagen:
      'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80',
    beneficios: ['Alineación discreta', 'Corrección de mordida', 'Controles periódicos'],
    procedimientos: [
      {
        titulo: 'Alineadores invisibles',
        subtitulo: 'Estética transparente',
        descripcion: 'Férulas removibles personalizadas para alinear tus dientes sin metal.',
        imagen:
          'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Autoligado pasivo',
        subtitulo: 'Movimiento eficiente',
        descripcion: 'Aparatología de baja fricción ideal para apiñamiento severo.',
        imagen:
          'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Diagnóstico oclusal',
        subtitulo: 'Estudio previo',
        descripcion: 'Análisis clínico y fotográfico para trazar un movimiento predecible.',
        imagen:
          'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Control y retención',
        subtitulo: 'Estabilidad',
        descripcion: 'Retenedores estéticos para mantener tu nueva sonrisa a largo plazo.',
        imagen:
          'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=700&q=80',
      },
    ],
  },
  {
    slug: 'implantes-dentales',
    id: 'implantes',
    navTitle: 'Implantes Dentales',
    titulo: 'Implantes Dentales de Titanio',
    corta: 'Soluciones fijas para reemplazar piezas dentales ausentes.',
    descripcion:
      'Raíces artificiales biocompatibles que recuperan tu fuerza al masticar, preservan el hueso y lucen como dientes naturales.',
    imagen:
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80',
    beneficios: ['Aspecto natural', 'Evita pérdida ósea', 'Alta durabilidad'],
    procedimientos: [
      {
        titulo: 'Implante individual',
        subtitulo: 'Sustitución fija',
        descripcion: 'Reemplazo unitario con corona estética sin desgastar dientes vecinos.',
        imagen:
          'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Puente sobre implantes',
        subtitulo: 'Varias piezas',
        descripcion: 'Restauración fija para recuperar múltiples dientes continuos con firmeza.',
        imagen:
          'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Regeneración ósea',
        subtitulo: 'Preparación previa',
        descripcion: 'Refuerzo del soporte óseo para garantizar una integración segura.',
        imagen:
          'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Arcada completa',
        subtitulo: 'Rehabilitación total',
        descripcion: 'Devolución integral de la función y estética en toda la dentadura.',
        imagen:
          'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=700&q=80',
      },
    ],
  },
  {
    slug: 'diseno-de-sonrisa',
    id: 'estetica',
    navTitle: 'Diseño de Sonrisa',
    titulo: 'Estética Dental y Diseño de Sonrisa',
    corta: 'Armonización de forma, proporción y brillo dental.',
    descripcion:
      'Planeación digital, visagismo facial y carillas cerámicas de alta gama con protocolos mínimamente invasivos.',
    imagen:
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80',
    beneficios: ['Sonrisa armónica', 'Mayor confianza', 'Mínimo desgaste'],
    procedimientos: [
      {
        titulo: 'Carillas de disilicato',
        subtitulo: 'Láminas cerámicas',
        descripcion: 'Láminas ultrafinas para corregir espacios, color y forma con naturalidad.',
        imagen:
          'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Blanqueamiento LED',
        subtitulo: 'Aclaramiento rápido',
        descripcion: 'Ilumina varios tonos tu esmalte en consultorio cuidando la sensibilidad.',
        imagen:
          'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Diseño digital y Mock-Up',
        subtitulo: 'Planificación previa',
        descripcion: 'Prueba estética en boca antes de iniciar el tratamiento definitivo.',
        imagen:
          'https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Contorneado estético',
        subtitulo: 'Bordes regulares',
        descripcion: 'Armonización sutil de bordes dentales y márgenes de encía.',
        imagen:
          'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=700&q=80',
      },
    ],
  },
  {
    slug: 'blanqueamiento-dental',
    id: 'operatoria',
    navTitle: 'Blanqueamiento Dental',
    titulo: 'Blanqueamiento y Operatoria Estética',
    corta: 'Limpieza ultrasónica, aclaramiento y resinas de alta estética.',
    descripcion:
      'Eliminamos pigmentaciones por café o té mediante geles clínicos de pH neutro y restauraciones mimetizadas con tu esmalte.',
    imagen:
      'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80',
    beneficios: ['Baja sensibilidad', 'Cuidado del esmalte', 'Cambio visible en 1 cita'],
    procedimientos: [
      {
        titulo: 'Aclaramiento clínico',
        subtitulo: 'Mejora el color',
        descripcion: 'Procedimiento con barrera gingival para iluminar tu sonrisa con seguridad.',
        imagen:
          'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Limpieza ultrasónica',
        subtitulo: 'Higiene profesional',
        descripcion: 'Remoción indolora de sarro, placa bacteriana y manchas superficiales.',
        imagen:
          'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Resinas premium',
        subtitulo: 'Alta estética',
        descripcion: 'Restauraciones que igualan el brillo y tono natural de tus dientes.',
        imagen:
          'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Operatoria conservadora',
        subtitulo: 'Eliminación de caries',
        descripcion: 'Reconstrucción funcional preservando al máximo tu tejido dental sano.',
        imagen:
          'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80',
      },
    ],
  },
  {
    slug: 'odontologia-integral',
    id: 'rehabilitacion',
    navTitle: 'Odontología Integral',
    titulo: 'Rehabilitación Oral, Periodoncia y Prótesis',
    corta: 'Recupera la función masticatoria, salud gingival y confort.',
    descripcion:
      'Restauración integral libre de metal (coronas de zirconia, incrustaciones, manejo de bruxismo) y cuidado periodontal especializado.',
    imagen:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
    beneficios: ['Salud gingival firme', 'Restauración sin metal', 'Función masticatoria'],
    procedimientos: [
      {
        titulo: 'Coronas de zirconia',
        subtitulo: 'Libre de metal',
        descripcion: 'Restablecimiento por desgaste o bruxismo con cerámica de alta resistencia.',
        imagen:
          'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Periodoncia clínica',
        subtitulo: 'Salud de encías',
        descripcion: 'Raspado y alisado radicular para eliminar sangrado e inflamación gingival.',
        imagen:
          'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Prótesis y guardas',
        subtitulo: 'Función y protección',
        descripcion: 'Prótesis confortables y férulas oclusales para protegerte del bruxismo.',
        imagen:
          'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=700&q=80',
      },
      {
        titulo: 'Endodoncia sin dolor',
        subtitulo: 'Conservación dental',
        descripcion: 'Alivio profundo de molestias y salvamento de tus piezas naturales.',
        imagen:
          'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=700&q=80',
      },
    ],
  },
];

export const casosPorFasesData = [
  {
    id: 'caso-01',
    numero: '01',
    area: 'ESTÉTICA DENTAL',
    titulo: 'Blanqueamiento Dental',
    resumen: 'Pacientes con pigmentación por café o té; revisión previa de esmalte y encías.',
    tratamiento: 'Aclaramiento clínico controlado para reducir sensibilidad y mejorar el tono.',
    fases: [
      {
        numero: '01',
        etapa: 'Evaluación',
        titulo: 'Valoración del color',
        descripcion: 'Revisión de esmalte y registro colorimétrico.',
      },
      {
        numero: '02',
        etapa: 'Tratamiento',
        titulo: 'Sesión clínica',
        descripcion: 'Gel aclarador con barrera gingival protectora.',
      },
      {
        numero: '03',
        etapa: 'Seguimiento',
        titulo: 'Remineralización',
        descripcion: 'Pulido final y guía de mantenimiento en casa.',
      },
    ],
  },
  {
    id: 'caso-02',
    numero: '02',
    area: 'ALTA ESTÉTICA',
    titulo: 'Diseño de Sonrisa con Carillas Cerámicas',
    resumen: 'Cierre de espacios interdentales y corrección de bordes irregulares.',
    tratamiento: 'Visagismo facial y colocación de carillas de disilicato de litio.',
    fases: [
      {
        numero: '01',
        etapa: 'Planeación',
        titulo: 'Escaneo y Visagismo',
        descripcion: 'Diseño digital acorde a tus proporciones faciales.',
      },
      {
        numero: '02',
        etapa: 'Mock-Up',
        titulo: 'Prueba en Boca',
        descripcion: 'Previsualización real antes del cementado.',
      },
      {
        numero: '03',
        etapa: 'Restauración',
        titulo: 'Carillas Cerámicas',
        descripcion: 'Adhesión de láminas de disilicato de alta naturalidad.',
      },
    ],
  },
  {
    id: 'caso-03',
    numero: '03',
    area: 'ORTODONCIA',
    titulo: 'Ortodoncia de Autoligado Pasivo',
    resumen: 'Corrección de apiñamiento severo y alteración funcional de la mordida.',
    tratamiento: 'Aparatología de autoligado pasivo con controles periódicos.',
    fases: [
      {
        numero: '01',
        etapa: 'Valoración',
        titulo: 'Diagnóstico Oclusal',
        descripcion: 'Estudio radiográfico y plan de alineación.',
      },
      {
        numero: '02',
        etapa: 'Tratamiento',
        titulo: 'Alineación Dental',
        descripcion: 'Arcos ligeros de baja fricción y ajuste gradual.',
      },
      {
        numero: '03',
        etapa: 'Seguimiento',
        titulo: 'Control y Retención',
        descripcion: 'Estabilidad oclusal mediante retenedores.',
      },
    ],
  },
  {
    id: 'caso-04',
    numero: '04',
    area: 'SALUD DE ENCÍAS',
    titulo: 'Rehabilitación Periodontal y Plastia Gingival',
    resumen: 'Atención al sangrado gingival y asimetrías en el contorno de la encía.',
    tratamiento: 'Control de placa, raspado radicular y armonización gingival.',
    fases: [
      {
        numero: '01',
        etapa: 'Diagnóstico',
        titulo: 'Periodontograma',
        descripcion: 'Evaluación milimétrica del estado gingival.',
      },
      {
        numero: '02',
        etapa: 'Tratamiento',
        titulo: 'Alisado y Plastia',
        descripcion: 'Descontaminación profunda y recontorneado.',
      },
      {
        numero: '03',
        etapa: 'Seguimiento',
        titulo: 'Mantenimiento',
        descripcion: 'Encías firmes, sanas y simétricas.',
      },
    ],
  },
  {
    id: 'caso-05',
    numero: '05',
    area: 'FUNCIÓN Y PRÓTESIS',
    titulo: 'Rehabilitación Oral Libre de Metal',
    resumen: 'Pacientes con bruxismo, desgaste severo y restauraciones antiguas.',
    tratamiento: 'Coronas de zirconia, incrustaciones estéticas y guarda oclusal.',
    fases: [
      {
        numero: '01',
        etapa: 'Diagnóstico',
        titulo: 'Planificación Oclusal',
        descripcion: 'Análisis articular y de dimensión vertical.',
      },
      {
        numero: '02',
        etapa: 'Tratamiento',
        titulo: 'Adaptación Protésica',
        descripcion: 'Preparación conservadora y pruebas funcionales.',
      },
      {
        numero: '03',
        etapa: 'Seguimiento',
        titulo: 'Zirconia y Guarda',
        descripcion: 'Cementación definitiva y férula de protección.',
      },
    ],
  },
];

export const preguntasFrecuentesData = [
  {
    id: 'faq-1',
    pregunta: '¿Qué incluye la primera cita de valoración con la Dra. Janet?',
    respuesta:
      'Incluye revisión clínica integral de dientes y encías, diagnóstico personalizado, explicación clara de alternativas y tu plan de tratamiento paso a paso.',
  },
  {
    id: 'faq-2',
    pregunta: '¿Las carillas cerámicas o el blanqueamiento dañan el esmalte?',
    respuesta:
      'No. Empleamos protocolos mínimamente invasivos con prueba Mock-Up previa y geles clínicos de pH neutro que cuidan y preservan tu esmalte natural.',
  },
  {
    id: 'faq-3',
    pregunta: '¿Qué opciones ofrecen para el bruxismo o desgaste dental?',
    respuesta:
      'Rehabilitación libre de metal con incrustaciones, coronas de zirconia para recuperar la altura dental y guardas oclusales personalizadas.',
  },
  {
    id: 'faq-4',
    pregunta: '¿Dónde se ubica la clínica y cómo puedo agendar mi cita?',
    respuesta:
      'Estamos en Oaxaca de Juárez, Oaxaca. Puedes agendar desde el formulario de contacto, por llamada telefónica o vía WhatsApp.',
  },
];

export const contactoData = {
  titulo: 'Contacto',
  ubicacion: 'Oaxaca de Juárez, Oaxaca',
  telefono: '+52 (951) 000-0000',
  correo: 'contacto@drajanet.com',
  horarios: 'Lun – Vie: 9:00 a 19:00 h · Sáb: 9:00 a 14:00 h',
  coordenadasMapa:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61026.79056776342!2d-96.7618625!3d17.0654241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85c7224903923925%3A0x573b3a2e3e1c9d0!2sOaxaca%20de%20Ju%C3%A1rez%2C%20Oax.!5e0!3m2!1ses-419!2smx!4v1710000000000!5m2!1ses-419!2smx',
};

export const avisosLegalesData = {
  aviso: {
    id: 'aviso',
    titulo: 'Aviso de Privacidad',
    subtitulo: 'Clínica Odontológica Dra. Janet · Oaxaca de Juárez, Oaxaca',
    texto:
      'En la Clínica Odontológica Dra. Janet protegemos tus datos personales y clínicos conforme a la normativa aplicable. La información recabada se utiliza exclusivamente para agendar citas, brindar seguimiento odontológico personalizado y mantener comunicación directa contigo.',
  },
  terminos: {
    id: 'terminos',
    titulo: 'Términos y Condiciones',
    subtitulo: 'Uso del portal informativo y solicitud de citas',
    texto:
      'La información publicada sobre tratamientos y casos clínicos tiene carácter orientativo. Todo tratamiento odontológico requiere valoración clínica presencial previa por parte de la Dra. Janet (Cédula Profesional 9240210).',
  },
  cookies: {
    id: 'cookies',
    titulo: 'Política de Cookies',
    subtitulo: 'Experiencia de navegación y preferencias técnicas',
    texto:
      'Este sitio utiliza únicamente recursos técnicos esenciales para el correcto funcionamiento de la interfaz y navegación entre secciones, sin recolectar datos publicitarios.',
  },
};
