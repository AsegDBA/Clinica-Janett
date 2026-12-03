# Desarrollo y arquitectura de Smilux

## Alcance y estado del aprendizaje automático

Smilux es una página web para una clínica odontológica, construida con React 19 y Vite 6. Incluye secciones informativas, un formulario de contacto y un asistente flotante con avatar, dictado y respuestas habladas.

**En el estado actual no hay una red neuronal entrenada que clasifique las preguntas ni un servicio de inferencia conectado a la aplicación.** El asistente responde mediante reglas de palabras clave ejecutadas en el navegador. Los archivos de `salida_dataset/` son un inventario heurístico y un borrador de intenciones; no son un conjunto de entrenamiento aprobado ni un modelo.

El archivo `Bot/voces/es_MX-claude-high.onnx` sí contiene un modelo ONNX, pero se usa como voz local de Piper para convertir texto en audio (TTS). No interpreta preguntas ni genera las respuestas del asistente. De forma similar, la voz Microsoft Dalia y la voz del navegador se encargan de leer en voz alta una respuesta ya seleccionada.

## Cómo se inicia y cómo se despliega

### Desarrollo local

1. Instalar Node.js y npm.
2. Ejecutar `iniciar.bat` en Windows, o instalar las dependencias con `npm install` y ejecutar `npm run dev`.
3. Vite sirve `index.html`, los componentes React y los archivos estáticos de `public/`.
4. `index.html` carga los scripts globales del asistente y avatar antes de `src/main.jsx`.
5. Si se usa `iniciar.bat`, el script comprueba Node/npm, intenta preparar Python y los motores TTS, copia los modelos de avatar desde `Bot/avatars/` a `public/avatars/` si hace falta y abre el servidor Vite.

El plugin de `vite.config.js` expone `/api/tts` en el servidor de desarrollo y en el servidor de vista previa de Vite. Invoca Python con `edge-tts` y puede usar Piper como alternativa local. Este middleware **no forma parte de los archivos estáticos que genera `npm run build`**. Para conservar esa voz en un despliegue de producción hay que alojar `/api/tts` en un backend o función de servidor; si no está disponible, el avatar intenta usar la síntesis de voz del navegador.

### Compilación y publicación

- `npm run build` compila la aplicación y genera la carpeta `dist/`.
- `npm run preview` permite revisar localmente esa compilación.
- Para publicar el sitio estático, se sirve el contenido de `dist/` desde un alojamiento web. La configuración del alojamiento debe permitir entregar `index.html` y los recursos estáticos; si se necesita TTS de servidor, también debe configurar por separado `/api/tts`.
- `dist/` es un artefacto generado, no la fuente que se debe editar. Los cambios se hacen en `src/`, `public/` y la configuración del proyecto y luego se vuelve a compilar.

## Cómo trabajan juntas las partes

1. `index.html` crea el elemento `#root`, declara el mapa de importaciones para Three.js y TalkingHead y carga los scripts globales de `public/js/`.
2. `src/main.jsx` monta `src/App.jsx` dentro de `#root`.
3. `App.jsx` compone encabezado, página principal, pie de página y asistente flotante. `HomePage.jsx` reúne las secciones de la página.
4. Los componentes React toman información principalmente de `src/data/clinicData.js` y `src/data/navData.js`; los componentes de interfaz compartidos están en `src/components/ui/`.
5. Al enviar una pregunta, `AsistenteFlotante.jsx` obtiene el texto escrito o el dictado del navegador y llama a `window.Asistente.responder()`, definido en `public/js/asistente.js`.
6. `asistente.js` normaliza el texto, compara palabras completas con las claves definidas en `public/js/contenido.js` y devuelve una respuesta y un área. `config.js` activa estas respuestas con `CONFIG_ASISTENTE.respuestas: true`.
7. El componente muestra el texto, ofrece un enlace a la sección correspondiente y pide al avatar que lo pronuncie. La respuesta se resuelve en el cliente: no se envía la consulta a un clasificador del servidor.
8. `avatar3d.js`, los módulos y modelos de `public/` proporcionan la presentación visual, animación y pronunciación. No son el motor que decide qué responder.
9. `extraer_dataset.py` analiza texto estáticamente para generar los archivos de `salida_dataset/`. Este proceso no ejecuta la web, no entrena la red neuronal y no cambia la lógica del asistente.

## Respuesta: ¿Cómo hacemos que nuestra aplicación web utilice el aprendizaje de la red neuronal?

Primero hay que entrenar y validar un modelo de clasificación de intenciones; hoy la web no tiene un modelo de ese tipo que pueda cargar. El flujo recomendado para incorporarlo sería:

1. **Preparar datos reales y aprobados.** Revisar las etiquetas sugeridas y crear ejemplos de preguntas de pacientes para intenciones como tratamientos, casos clínicos, equipo, contacto y citas. Los 914 fragmentos y 137 sugerencias que informa `salida_dataset/INFORME.md` son contenido extraído, no preguntas validadas; `borrador_intenciones.json` tiene ejemplos vacíos y respuestas sin aprobar. No se deben incluir datos identificables o información clínica de pacientes sin autorización, base legal y anonimización adecuada.
2. **Entrenar y medir el modelo fuera de la interfaz.** Separar datos de entrenamiento, validación y prueba; evaluar errores y desempeño por intención; y fijar un umbral de confianza y un comportamiento de reserva. No hay métricas verificadas de un clasificador en este repositorio.
3. **Publicar inferencia con una interfaz definida.** Una opción apropiada es un endpoint de backend, por ejemplo `POST /api/asistente`, que recibe `{ "pregunta": "..." }` y devuelve una salida acotada, como `{ "intencion": "consultar_tratamiento", "confianza": 0.92, "area": "servicios", "respuesta": "..." }`. El servidor carga el modelo y evita exponer claves privadas. También se puede ejecutar un modelo pequeño en el navegador, pero habría que exportarlo a un formato compatible y considerar el tamaño, rendimiento y compatibilidad del dispositivo.
4. **Conectar el asistente React al endpoint.** Sustituir la llamada síncrona a `Asistente.responder()` de `AsistenteFlotante.jsx` por una llamada asíncrona al servicio; validar la respuesta, mostrar el estado de carga y manejar fallos explícitamente. Se puede conservar `MAPA_SECCION` para convertir el área predicha en los enlaces de navegación existentes.
5. **Controlar resultados y actualizar el modelo.** Si la confianza está bajo el umbral, pedir una aclaración o mostrar una respuesta segura de reserva. La información odontológica debe ser orientativa: el asistente no debe diagnosticar, recomendar tratamientos personalizados ni sustituir la valoración de un profesional. Revisar periódicamente errores con datos tratados de forma segura y volver a entrenar solo con ejemplos aprobados.

En resumen: el modelo aprendería a identificar la intención de la pregunta; la aplicación recibiría esa intención y mostraría la respuesta o sección apropiada. La voz ONNX de Piper puede seguir leyéndola, pero no es la red neuronal que la entiende.

## Inventario de archivos del proyecto

El inventario explica los archivos del proyecto presentes fuera de `node_modules/`. Esa carpeta contiene dependencias instaladas automáticamente y puede incluir miles de archivos; se reconstruye con `npm install` usando `package.json` y `package-lock.json`, por lo que no se enumera archivo por archivo. `dist/` sí se incluye como fotografía de la última compilación disponible, aunque sus archivos se regeneran.

### Raíz

| Archivo | Función |
|---|---|
| `.gitignore` | Indica qué archivos generados, dependencias y configuraciones locales deben excluirse de Git. |
| `components.json` | Configuración de shadcn/ui: estilos, variables, iconos y alias de componentes. |
| `DESARROLLO.md` | Este documento: arquitectura, despliegue, inventario y estado de ML. |
| `DETALLES.md` | Notas técnicas previas; documenta que el asistente usa reglas y que no hay métricas de un clasificador neuronal. |
| `eslint.config.js` | Reglas de ESLint para JavaScript y React; excluye los árboles generados o estáticos indicados en su configuración. |
| `extraer_dataset.py` | Extractor estático de textos y sugerencias de dominios/intenciones; no ejecuta el sitio ni entrena modelos. |
| `extraer_dataset_corregido.bat` | Ejecuta el extractor con Python 3 desde la raíz y valida que estén los archivos necesarios. |
| `index.html` | Página inicial de Vite; monta React, declara imports de Three/TalkingHead y carga scripts globales del asistente. |
| `iniciar.bat` | Ayudante de inicio local en Windows para dependencias, Python/TTS, recursos del avatar y servidor Vite. |
| `jsconfig.json` | Configura el alias `@/*` para que apunte a `src/*` en el editor. |
| `package.json` | Define scripts npm, dependencias y herramientas de desarrollo. |
| `package-lock.json` | Fija las versiones concretas de dependencias para instalaciones reproducibles con npm. |
| `README.md` | README existente basado principalmente en la plantilla inicial de React/Vite. |
| `vite.config.js` | Configura React, Tailwind, alias `@` y middleware `/api/tts` para desarrollo y vista previa. |

### Aplicación React: `src/`

| Archivo | Función |
|---|---|
| `src/main.jsx` | Punto de entrada; importa estilos y monta `App` en `#root`. |
| `src/App.jsx` | Composición general de encabezado, página de inicio, pie y asistente flotante. |
| `src/App.css` | Estilos de plantilla de Vite/React; no es la hoja principal de diseño de la clínica. |
| `src/index.css` | Tailwind, tokens de tema, estilos globales, animaciones y estilos del asistente flotante. |
| `src/assets/hero-video.mp4` | Video local usado como fondo de la portada. |
| `src/assets/react.svg` | Imagen SVG de plantilla de React, disponible como recurso local. |
| `src/components/common/AsistenteFlotante.jsx` | Interfaz del asistente; captura texto/dictado, llama al clasificador por reglas, presenta respuestas/enlaces y controla voz/avatar. |
| `src/components/layout/header/Header.jsx` | Encabezado de marca; adapta su apariencia al desplazamiento y coordina hash de navegación. |
| `src/components/layout/header/NavDesk.jsx` | Navegación de escritorio, menú desplegable, seguimiento de sección activa y enlace de citas. |
| `src/components/layout/header/mobile/m.jsx` | Archivo vacío (0 bytes) en el árbol del proyecto; actualmente no implementa navegación móvil. |
| `src/components/layout/footer/Footer.jsx` | Pie con datos, enlaces rápidos, redes sociales y enlaces a avisos legales. |
| `src/components/ui/accordion.jsx` | Componentes de acordeón basados en Radix para preguntas frecuentes. |
| `src/components/ui/badge.jsx` | Componente de insignia visual reutilizable. |
| `src/components/ui/button.jsx` | Botón reutilizable con variantes y soporte para composición como enlace. |
| `src/components/ui/card.jsx` | Partes reutilizables de tarjetas. |
| `src/components/ui/carousel.jsx` | Componentes de carrusel basados en Embla. |
| `src/components/ui/dialog.jsx` | Componentes de diálogo/modal basados en Radix. |
| `src/components/ui/input.jsx` | Elementos de formulario reutilizables: campos, etiquetas y áreas de texto. |
| `src/components/ui/navigation-menu.jsx` | Componentes del menú de navegación basado en Radix. |
| `src/components/ui/tabs.jsx` | Componentes de pestañas reutilizables. |
| `src/data/clinicData.js` | Datos presentados en las secciones React: doctora, instalaciones, tratamientos, casos, FAQ, contacto y avisos. |
| `src/data/navData.js` | Estructura del menú, generación de slugs y determinación de la categoría de navegación activa. |
| `src/lib/utils.js` | Reexporta la utilidad `cn` para combinar clases CSS. |
| `src/pages/home/HomePage.jsx` | Ordena las secciones que forman la página principal. |
| `src/pages/home/components/Hero.jsx` | Portada con video, presentación y botones de acción. |
| `src/pages/home/components/StatsBar.jsx` | Barra de cifras visuales con animación de conteo. |
| `src/pages/home/components/Services.jsx` | Carrusel de tarjetas de tratamientos destacados. |
| `src/pages/home/components/SpecialtiesDetail.jsx` | Detalles de especialidades, procedimientos, beneficios y enlaces de cita. |
| `src/pages/home/components/AboutUs.jsx` | Perfil de la doctora, credenciales, instalaciones y tecnología 3D. |
| `src/pages/home/components/ClinicalCases.jsx` | Comparador interactivo antes/después y selector de casos de muestra. |
| `src/pages/home/components/CasePhases.jsx` | Fases de casos y preguntas frecuentes. |
| `src/pages/home/components/ContactSection.jsx` | Información de contacto, mapa, formulario visual y modal legal. |

### Asistente, avatar y voz: `Bot/`

Los elementos de `Bot/` guardan recursos del bot. Los archivos que carga directamente la web deben estar publicados también en `public/`. `iniciar.bat` copia los avatares si faltan; `index.html` importa módulos y scripts desde las rutas públicas.

| Archivo | Función |
|---|---|
| `Bot/avatars/asistente.glb` | Modelo 3D animado en formato GLB. |
| `Bot/avatars/mpfb.glb` | Modelo 3D alternativo de avatar. |
| `Bot/modules/dynamicbones.mjs` | Módulo de simulación de movimiento dinámico de huesos del avatar. |
| `Bot/modules/lipsync-es.mjs` | Módulo de sincronización labial para español. |
| `Bot/modules/playback-worklet.js` | Procesador de audio para reproducción mediante AudioWorklet. |
| `Bot/modules/retargeter.mjs` | Adapta transformaciones/esqueletos para el avatar. |
| `Bot/modules/talkinghead.mjs` | Motor TalkingHead que integra modelo 3D, audio y animación facial. |
| `Bot/scripts/avatar-toon.bundle.js` | Biblioteca empaquetada usada por el avatar toon/3D. |
| `Bot/scripts/avatar.js` | Implementación SVG de respaldo del avatar y voz del navegador. |
| `Bot/scripts/avatar3d.js` | Controlador que coordina avatares y pronunciación. |
| `Bot/toon/index.js` | Punto de entrada y exportaciones del sistema toon/VRM. |
| `Bot/toon/toon.js` | Genera y anima el personaje toon por código. |
| `Bot/toon/vrm.js` | Carga y anima modelos VRM/GLB. |
| `Bot/voces/es_MX-claude-high.onnx` | Modelo acústico local Piper para síntesis de voz, no para clasificar preguntas. |
| `Bot/voces/es_MX-claude-high.onnx.json` | Metadatos de idioma, audio, fonemas y configuración del modelo Piper. |

### Archivos estáticos del navegador: `public/`

Vite copia estos recursos a la salida de compilación conservando rutas y nombres.

| Archivo | Función |
|---|---|
| `public/vite.svg` | Icono SVG heredado de la plantilla Vite. |
| `public/avatars/asistente.glb` | Copia pública del avatar toon que carga el navegador. |
| `public/avatars/mpfb.glb` | Copia pública del modelo alternativo. |
| `public/js/asistente.js` | Lógica actual de selección de respuestas mediante reglas y palabras clave; publica `window.Asistente`. |
| `public/js/avatar-toon.bundle.js` | Código empaquetado para renderizar el avatar toon. |
| `public/js/avatar.js` | Avatar SVG y voz de reserva del navegador; publica su interfaz global. |
| `public/js/avatar3d.js` | Control del avatar, render 3D, voz, TTS y sincronización labial. |
| `public/js/config.js` | Configuración global de voz, modelos de avatar, activación de respuestas y fondo. |
| `public/js/contenido.js` | Contenido del bot, claves para reglas, respuestas, servicios, casos y datos de contacto; publica `window.SITIO`. |
| `public/js/icons.js` | Iconos SVG del bot; publica `window.ICONS` y `window.ic`. |
| `public/modules/dynamicbones.mjs` | Módulo público de huesos dinámicos del avatar. |
| `public/modules/lipsync-es.mjs` | Módulo público de sincronización labial en español. |
| `public/modules/playback-worklet.js` | Módulo de audio que usa TalkingHead. |
| `public/modules/retargeter.mjs` | Módulo público de adaptación de esqueletos/poses. |
| `public/modules/talkinghead.mjs` | Motor de avatar hablado importado mediante el mapa de `index.html`. |
| `public/vendor/three/LICENSE` | Licencia de Three.js distribuida con la copia local. |
| `public/vendor/three/build/three.core.js` | Núcleo de Three.js. |
| `public/vendor/three/build/three.module.js` | Construcción modular de Three.js importada por la aplicación. |
| `public/vendor/three/examples/jsm/controls/OrbitControls.js` | Controles de cámara/orbita de Three.js. |
| `public/vendor/three/examples/jsm/curves/NURBSCurve.js` | Curvas NURBS para geometría. |
| `public/vendor/three/examples/jsm/curves/NURBSUtils.js` | Utilidades matemáticas para curvas NURBS. |
| `public/vendor/three/examples/jsm/environments/RoomEnvironment.js` | Entorno de iluminación de ejemplo de Three.js. |
| `public/vendor/three/examples/jsm/libs/fflate.module.js` | Biblioteca de compresión/descompresión usada por cargadores. |
| `public/vendor/three/examples/jsm/libs/meshopt_decoder.module.js` | Decodificador de geometría comprimida Meshopt. |
| `public/vendor/three/examples/jsm/libs/stats.module.js` | Utilidad de estadísticas de rendimiento. |
| `public/vendor/three/examples/jsm/libs/draco/gltf/draco_decoder.js` | Decodificador Draco para modelos comprimidos. |
| `public/vendor/three/examples/jsm/libs/draco/gltf/draco_decoder.wasm` | Módulo WebAssembly del decodificador Draco. |
| `public/vendor/three/examples/jsm/libs/draco/gltf/draco_wasm_wrapper.js` | Adaptador JavaScript del decodificador Draco. |
| `public/vendor/three/examples/jsm/loaders/DRACOLoader.js` | Cargador Draco de Three.js. |
| `public/vendor/three/examples/jsm/loaders/FBXLoader.js` | Cargador de modelos FBX. |
| `public/vendor/three/examples/jsm/loaders/GLTFLoader.js` | Cargador GLTF/GLB usado para el avatar. |
| `public/vendor/three/examples/jsm/utils/BufferGeometryUtils.js` | Utilidades para geometría de Three.js. |

`Bot/scripts/avatar.js`, `Bot/scripts/avatar3d.js` y `Bot/scripts/avatar-toon.bundle.js` son copias byte a byte de sus homónimos en `public/js` en la versión revisada. La web carga los de `public/js`; al editar o actualizar estos scripts hay que evitar que las copias diverjan.

### Datos extraídos: `salida_dataset/`

| Archivo | Función |
|---|---|
| `salida_dataset/INFORME.md` | Resumen de extracción: archivos examinados, fragmentos, sugerencias por dominio y advertencias. |
| `salida_dataset/borrador_intenciones.json` | Borrador de intenciones con ejemplos de usuario vacíos y respuestas no aprobadas. |
| `salida_dataset/inventario_contenido.csv` | Inventario tabular de textos, archivo fuente, campo y etiquetas sugeridas. |
| `salida_dataset/inventario_contenido.json` | El mismo inventario en formato JSON. |

Estos archivos pueden servir como punto de partida para revisión humana, pero **no se conectan al asistente web ni son datos de entrenamiento listos para usar**.

### Compilación actual: `dist/`

Esta carpeta contiene una compilación generada por Vite. Sus nombres con hash pueden cambiar al compilar de nuevo.

| Archivo o grupo | Función |
|---|---|
| `dist/index.html` | HTML de entrada de la compilación. |
| `dist/vite.svg` | Icono estático de la plantilla. |
| `dist/assets/geist-cyrillic-ext-wght-normal-DjL33-gN.woff2`, `dist/assets/geist-cyrillic-wght-normal-BEAKL7Jp.woff2`, `dist/assets/geist-latin-ext-wght-normal-DC-KSUi6.woff2`, `dist/assets/geist-latin-wght-normal-BgDaEnEv.woff2`, `dist/assets/geist-vietnamese-wght-normal-6IgcOCM7.woff2` | Archivos de fuentes incluidos en la compilación. |
| `dist/assets/hero-video-EoxzKY--.mp4` | Copia procesada del video de portada. |
| `dist/assets/index-Cj2LjwVm.css` | CSS compilado y minificado de la aplicación. |
| `dist/assets/index-Dhww2FU4.js` | JavaScript compilado y minificado de React y sus dependencias. |
| `dist/avatars/asistente.glb`, `dist/avatars/mpfb.glb` | Modelos de avatar servidos desde la salida de compilación. |
| `dist/js/asistente.js`, `dist/js/avatar-toon.bundle.js`, `dist/js/avatar.js`, `dist/js/avatar3d.js`, `dist/js/config.js`, `dist/js/contenido.js`, `dist/js/icons.js` | Scripts estáticos del asistente copiados desde `public/js/`. |
| `dist/modules/dynamicbones.mjs`, `dist/modules/lipsync-es.mjs`, `dist/modules/playback-worklet.js`, `dist/modules/retargeter.mjs`, `dist/modules/talkinghead.mjs` | Módulos públicos de avatar y audio copiados a la compilación. |
| `dist/vendor/three/LICENSE`, `dist/vendor/three/build/three.core.js`, `dist/vendor/three/build/three.module.js` | Licencia y bibliotecas principales de Three.js. |
| `dist/vendor/three/examples/jsm/controls/OrbitControls.js`, `dist/vendor/three/examples/jsm/curves/NURBSCurve.js`, `dist/vendor/three/examples/jsm/curves/NURBSUtils.js`, `dist/vendor/three/examples/jsm/environments/RoomEnvironment.js`, `dist/vendor/three/examples/jsm/utils/BufferGeometryUtils.js` | Controles y utilidades de Three.js. |
| `dist/vendor/three/examples/jsm/libs/fflate.module.js`, `dist/vendor/three/examples/jsm/libs/meshopt_decoder.module.js`, `dist/vendor/three/examples/jsm/libs/stats.module.js`, `dist/vendor/three/examples/jsm/libs/draco/gltf/draco_decoder.js`, `dist/vendor/three/examples/jsm/libs/draco/gltf/draco_decoder.wasm`, `dist/vendor/three/examples/jsm/libs/draco/gltf/draco_wasm_wrapper.js` | Bibliotecas auxiliares, métricas y decodificadores. |
| `dist/vendor/three/examples/jsm/loaders/DRACOLoader.js`, `dist/vendor/three/examples/jsm/loaders/FBXLoader.js`, `dist/vendor/three/examples/jsm/loaders/GLTFLoader.js` | Cargadores de modelos y geometría. |

## Comandos útiles

| Comando | Uso |
|---|---|
| `npm install` | Instala dependencias descritas por los manifiestos npm. |
| `npm run dev` | Inicia Vite para desarrollo. |
| `npm run build` | Genera la salida de producción en `dist/`. |
| `npm run preview` | Sirve una vista previa local de `dist/`. |
| `npm run lint` | Analiza el código con ESLint. |
| `python extraer_dataset.py --root .` | Ejecuta el extractor heurístico de contenido. |
| `extraer_dataset_corregido.bat` | Ejecuta el extractor en Windows. |
