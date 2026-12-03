# Detalles técnicos y datos comprobables

Este documento complementa el [README](./README.md) con el comportamiento que se encuentra implementado en el código y con las cifras disponibles en los artefactos del proyecto. Distingue las mediciones de extracción de las métricas de modelos: no son equivalentes.

## Resumen del proyecto

Smilux es una página de una clínica odontológica construida con React 19 y Vite 6. La aplicación monta el contenido desde `src/main.jsx`; `src/App.jsx` compone encabezado, página principal, pie de página y asistente flotante. Las secciones de la página principal están implementadas como componentes React bajo `src/pages/home/`.

El asistente combina una interfaz React con scripts globales servidos desde `public/js/`. `index.html` carga `contenido.js`, `config.js` y `asistente.js` antes del punto de entrada React. El contenido conversacional y sus palabras clave están en `public/js/contenido.js`; la normalización y selección de respuestas, en `public/js/asistente.js`.

## Qué clasificación está implementada

**No hay un clasificador de texto entrenado ni una inferencia de modelos A, B o C en el proyecto actual.** El asistente usa reglas deterministas de palabras clave ejecutadas en JavaScript en el navegador:

1. Normaliza la pregunta a minúsculas, quita acentos y signos, y la separa en palabras.
2. Busca coincidencias de palabras completas entre la pregunta y las claves de cada servicio, caso, doctora o contacto.
3. En las coincidencias de servicios y contenido de la clínica, suma dos puntos por cada clave encontrada y selecciona la opción con mayor puntuación.
4. Para preguntas que mencionan casos, antes/después, fotos o resultados, usa una rama específica que busca casos clínicos.
5. Si no encuentra coincidencias, devuelve una respuesta general sin categoría de navegación.

Las claves, respuestas y sus elementos de contenido se definen en [`public/js/contenido.js`](./public/js/contenido.js); la lógica está en [`public/js/asistente.js`](./public/js/asistente.js), que publica `window.Asistente`. La configuración actual activa estas respuestas mediante `CONFIG_ASISTENTE.respuestas: true` en [`public/js/config.js`](./public/js/config.js). No se envía la pregunta a un servicio de clasificación del servidor.

El archivo ONNX que existe bajo `Bot/voces/` corresponde a una voz del asistente, no a un modelo de clasificación de texto. No debe usarse para atribuir exactitud, F1 o latencia de clasificación.

## Métricas de modelos A, B y C

No se encontraron modelos A, B o C, un conjunto de evaluación etiquetado ni resultados de evaluación que permitan calcular estas métricas. Por tanto, las cifras no están disponibles y no se deben presentar como resultados comprobados.

| Modelo | Exactitud | F1 macro | Tamaño del modelo de clasificación | Tiempo de inferencia |
|---|---:|---:|---:|---:|
| A | No medido | No medido | No disponible | No medido |
| B | No medido | No medido | No disponible | No medido |
| C | No medido | No medido | No disponible | No medido |

El asistente aplica reglas de palabras clave, no una inferencia de esos modelos. La espera de 700 ms en `src/components/common/AsistenteFlotante.jsx` es un retardo de interfaz antes de presentar la respuesta; **no** es una medición de latencia de inferencia.

## Datos de extracción disponibles

El [`INFORME.md`](./salida_dataset/INFORME.md) registra una extracción estática heurística de 54 archivos: 914 fragmentos y 137 intenciones sugeridas. La distribución preliminar reportada es:

| Dominio sugerido | Fragmentos |
|---|---:|
| `casos_clinicos` | 7 |
| `contacto` | 40 |
| `equipo_clinico` | 14 |
| `general` | 712 |
| `instalaciones_tecnologia` | 7 |
| `privacidad_legal` | 9 |
| `tratamientos` | 125 |
| **Total** | **914** |

Estos conteos describen fragmentos extraídos del contenido, no preguntas de usuarios ni ejemplos validados para entrenamiento. El extractor de [`extraer_dataset.py`](./extraer_dataset.py) usa reglas de palabras, no ejecuta la aplicación ni resuelve imports. El borrador de intenciones mantiene los ejemplos de usuario vacíos y las respuestas sin aprobar; las etiquetas requieren revisión. El informe también advierte que puede haber contenido publicitario, ficticio, incompleto o duplicado. En consecuencia, estos datos no acreditan exactitud ni F1.

## Integración web y navegación

La acción que inicia la consulta es enviar texto desde la barra del asistente flotante (botón de envío o tecla Enter). También se puede dictar una pregunta con el micrófono: si el navegador ofrece `SpeechRecognition` o `webkitSpeechRecognition`, el texto reconocido se procesa por la misma función. El botón flotante abre o fija la interfaz, pero no clasifica por sí solo.

El procesamiento de palabras clave ocurre en el navegador, en `window.Asistente.responder()`. La respuesta devuelve un área funcional (`servicios`, `casos`, `nosotros`, `contacto` u otra). `AsistenteFlotante.jsx` usa esa área para mostrar un enlace ancla:

| Área devuelta por el asistente | Destino de navegación | Sección en React |
|---|---|---|
| `servicios` | `#tratamientos` | `Services.jsx` |
| `casos` | `#casos-clinicos` | `ClinicalCases.jsx` |
| `nosotros` | `#nosotros` | `AboutUs.jsx` |
| `contacto` | `#contacto` | `ContactSection.jsx` |

La respuesta determina si se muestra el enlace; la navegación sucede cuando la persona lo pulsa. El texto y el dictado no desplazan automáticamente la página.

### Verificación reproducible

Se verificó en el navegador local el flujo de texto:

1. Abrir la aplicación y pulsar **Asistente**.
2. Escribir `implantes` y enviar.
3. Comprobar la respuesta de implantes y el enlace **Ver tratamientos**.
4. Pulsar el enlace y comprobar que la URL termina en `#tratamientos` y la página llega a esa sección.

También se ejecutaron `npm run build` (completó correctamente) y `npm run lint` (sin errores; reportó dos advertencias Fast Refresh en los componentes UI `button.jsx` y `carousel.jsx`). Esta verificación prueba el flujo concreto y que la aplicación compila, pero no constituye una evaluación estadística del clasificador. No se encontró una suite automatizada de pruebas para medir exactitud, F1 o tiempos de inferencia.

## Cómo se relacionan los siete dominios y las secciones

El extractor propone siete dominios para organizar fragmentos de contenido. La aplicación web, en cambio, usa áreas de respuesta para seleccionar enlaces. **No existe en el código una tabla formal que convierta la taxonomía de siete dominios en categorías de un modelo o en las cuatro rutas de navegación.** La correspondencia siguiente se puede deducir de los nombres y secciones existentes; describe la estructura del sitio, no una equivalencia de etiquetas validada:

| Dominio de extracción | Relación visible en el sitio | Estado |
|---|---|---|
| `tratamientos` | Área `servicios` → `#tratamientos` | Correspondencia funcional clara por contenido y destino; no es una equivalencia de modelo. |
| `equipo_clinico` | Área `nosotros` → `#nosotros` | Correspondencia funcional clara por contenido y destino; no es una equivalencia de modelo. |
| `casos_clinicos` | Área `casos` → `#casos-clinicos` | Correspondencia funcional clara por contenido y destino; no es una equivalencia de modelo. |
| `contacto` | Área `contacto` → `#contacto` | Correspondencia funcional clara por contenido y destino; no es una equivalencia de modelo. |
| `instalaciones_tecnologia` | Subsecciones de Nosotros (`#nuestras-instalaciones`, `#tecnologia-3d`) | El contenido está dentro de Nosotros, pero el asistente actual no devuelve rutas específicas para esas subsecciones. |
| `privacidad_legal` | Sin destino equivalente identificado en las secciones actuales | Sin correspondencia implementada. |
| `general` | Sin destino único | Categoría de reserva de la extracción, no se reparte automáticamente entre las demás categorías. Sus 712 fragmentos deben revisarse antes de reasignarse. |

Por lo tanto, “tratamientos con Servicios” y “equipo clínico con Nosotros” son descripciones razonables de las secciones actuales. No hay evidencia en el proyecto que permita afirmar que `general` se distribuye entre las cuatro categorías del cartel.

## Comandos del proyecto

Los scripts definidos en [`package.json`](./package.json) son:

| Comando | Uso |
|---|---|
| `npm run dev` | Servidor de desarrollo Vite |
| `npm run build` | Compilación de producción |
| `npm run preview` | Vista previa local de la compilación |
| `npm run lint` | Análisis ESLint |

Los detalles de uso general permanecen en el [README](./README.md); este archivo documenta la implementación observada y los límites de la evidencia disponible.
