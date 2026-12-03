# Guía para incorporar aprendizaje automático al asistente

## Para qué sirve esta guía

Este documento describe las acciones necesarias para que el asistente de Smilux use un modelo de aprendizaje automático para reconocer la intención de una consulta y dirigir a la persona a información odontológica aprobada.

La guía parte del código que existe en el repositorio y propone una ruta de implementación. **No significa que el modelo ya esté entrenado o conectado.** En el estado actual:

- `public/js/asistente.js` responde con reglas de palabras clave ejecutadas en el navegador.
- `public/js/contenido.js` contiene las palabras clave, respuestas y contenido que usan esas reglas.
- `salida_dataset/` contiene textos extraídos automáticamente y etiquetas sugeridas, no preguntas validadas para entrenar.
- `Bot/voces/es_MX-claude-high.onnx` se usa para la generación local de voz de Piper. No es el modelo que interpreta consultas.

Para una explicación de la arquitectura y de los archivos actuales, consulta [DESARROLLO.md](./DESARROLLO.md).

## Resultado esperado

Al terminar la integración, el flujo debería ser:

```text
Pregunta escrita o dictada
        ↓
Interfaz del asistente en React
        ↓
Servicio de inferencia con el modelo
        ↓
Intención + confianza + contenido aprobado
        ↓
Respuesta en pantalla + enlace de navegación + voz del avatar
```

El modelo identifica temas como “consultar tratamientos” o “agendar una cita”. No debe diagnosticar, evaluar síntomas ni decidir tratamientos para una persona. La respuesta informativa sigue controlada por la clínica y debe invitar a una valoración profesional cuando corresponda.

## Fase 1: definir qué debe reconocer el modelo

### Acción 1.1: acordar un catálogo pequeño de intenciones

Antes de recopilar datos, la clínica y el equipo técnico deben decidir qué consultas puede atender el asistente. Un primer catálogo manejable podría incluir:

| Intención propuesta | Ejemplo de lo que significa | Destino o acción posible |
|---|---|---|
| `consultar_tratamiento` | Pregunta por un tratamiento o especialidad | Sección de tratamientos |
| `consultar_casos` | Pregunta por casos, resultados o etapas | Sección de casos clínicos |
| `consultar_equipo` | Pregunta quién es la doctora o por su formación | Sección Nosotros |
| `consultar_contacto` | Pregunta por ubicación, teléfono, correo u horario | Sección de contacto |
| `solicitar_cita` | Quiere agendar o pedir una valoración | Formulario o información para contactar |
| `consulta_general` | Pregunta informativa que no cabe en las anteriores | Respuesta general aprobada |
| `fuera_de_alcance` | Mensaje ajeno a la clínica, petición de diagnóstico o intención incierta | Aclaración o derivación a contacto profesional |

**Cómo realizar esta acción:** escribir una definición breve por intención, qué incluye, qué no incluye, ejemplos positivos y ejemplos parecidos que deban etiquetarse distinto. Resolver también preguntas que mezclan temas, por ejemplo “¿hacen implantes y dónde están?”. Se puede decidir que el modelo devuelva una sola intención prioritaria o admitir varias; esa decisión debe estar fijada antes de preparar las etiquetas.

No usar automáticamente los siete dominios del extractor como etiquetas del modelo: son sugerencias heurísticas y no coinciden necesariamente con las áreas de navegación que ya usa React.

### Acción 1.2: definir la respuesta y el destino para cada intención

Para cada etiqueta, acordar una respuesta breve, segura y revisada por la clínica. Además, especificar si debe mostrar un enlace, por ejemplo `#tratamientos`, `#casos-clinicos`, `#nosotros` o `#contacto`.

**Cómo realizar esta acción:** mantener las respuestas en contenido controlado por la aplicación o en una fuente aprobada del servidor. El modelo puede predecir la intención y seleccionar un identificador de contenido; no es necesario permitir que invente recomendaciones odontológicas. Comprobar que cada enlace apunte a un `id` real de la página.

## Fase 2: preparar datos de entrenamiento

### Acción 2.1: revisar los datos existentes

El extractor [`extraer_dataset.py`](./extraer_dataset.py) analiza archivos de texto de forma estática. El informe actual de [`salida_dataset/INFORME.md`](./salida_dataset/INFORME.md) registra fragmentos extraídos y sugerencias, pero no ejemplos reales de consultas. En [`salida_dataset/borrador_intenciones.json`](./salida_dataset/borrador_intenciones.json), `ejemplos_usuario` está vacío y las respuestas no están aprobadas.

**Cómo realizar esta acción:**

1. Abrir el inventario CSV/JSON y revisar cada fragmento con alguien responsable del contenido clínico.
2. Corregir o descartar textos ficticios, repetidos, incompletos, promocionales o desactualizados.
3. Usar los fragmentos aprobados como fuente de información para redactar respuestas; no tratarlos como si fueran preguntas de pacientes.
4. Crear ejemplos de consultas escritos con palabras distintas a los títulos del sitio.

### Acción 2.2: construir un conjunto de ejemplos etiquetados

Guardar cada ejemplo como una fila independiente. Por ejemplo:

```csv
texto,intencion
"¿Qué opciones tienen para reemplazar una muela?",consultar_tratamiento
"¿Puedo ver ejemplos de tratamientos terminados?",consultar_casos
"¿En qué zona de Oaxaca está el consultorio?",consultar_contacto
"Quiero pedir una cita para una valoración",solicitar_cita
```

**Cómo realizar esta acción:** recopilar preguntas representativas de forma autorizada, redactar variaciones de lenguaje natural y etiquetar cada pregunta con una sola intención del catálogo acordado. Incluir frases breves, errores comunes de escritura, acentos/no acentos, sinónimos y preguntas que no corresponden a ninguna intención. Las variaciones deben parecer consultas auténticas, no copias mecánicas de la respuesta que se quiere obtener.

### Acción 2.3: proteger la privacidad

Las preguntas sobre salud dental pueden contener datos personales o información sensible.

**Cómo realizar esta acción:** no introducir historias clínicas ni identificadores personales en el conjunto de entrenamiento por defecto. Si se propone utilizar conversaciones reales, obtener revisión legal y autorización apropiada, retirar o anonimizar nombres, teléfonos, correos, direcciones y detalles que permitan identificar a alguien, y definir quién puede acceder a esos datos y cuánto tiempo se conservarán. El conjunto de datos no debe guardarse en un repositorio público.

### Acción 2.4: revisar calidad y representación

Un modelo aprende las etiquetas y patrones de los ejemplos que recibe. Si faltan ejemplos o una intención domina el conjunto, puede responder mal a consultas normales.

**Cómo realizar esta acción:**

1. Contar ejemplos por intención e identificar clases con pocos datos.
2. Quitar duplicados y corregir etiquetas contradictorias.
3. Incluir ejemplos que distingan intenciones cercanas, como “quiero una cita” frente a “¿dónde están?”.
4. Separar ejemplos para entrenamiento, validación y prueba antes de ajustar el modelo. Mantener preguntas duplicadas o casi idénticas en una sola partición para evitar que el resultado de prueba parezca mejor de lo que es.
5. Hacer que una persona responsable revise el conjunto y registre las decisiones de etiquetado.

**Criterio para avanzar:** no entrenar hasta que las etiquetas sean comprensibles, haya ejemplos suficientes y variados para cada intención, y las consultas de prueba no sean simples copias de las de entrenamiento.

## Fase 3: entrenar y evaluar el modelo

### Acción 3.1: escoger dónde se hará la inferencia

Para esta aplicación se recomienda comenzar con inferencia en un servicio de backend:

- El modelo y sus dependencias quedan en el servidor.
- La web envía una pregunta y recibe una predicción pequeña.
- Es más sencillo actualizar el modelo sin descargar un archivo grande a cada navegador.
- No se exponen claves privadas del servicio ni lógica de operación en el cliente.

La inferencia en el navegador es una alternativa si el modelo es suficientemente pequeño y se necesita operar sin servidor. Requiere exportar el modelo a un formato compatible con navegador, descargarlo al cliente, verificar el rendimiento en dispositivos modestos y considerar que sus archivos quedan visibles para quien visite la página.

### Acción 3.2: implementar una línea base y el modelo elegido

Aunque el objetivo sea incorporar una red neuronal, primero conviene medir una solución sencilla como referencia. Por ejemplo, un clasificador tradicional con TF-IDF y regresión logística permite comprobar si las etiquetas y los ejemplos tienen señal útil. Luego se compara con el modelo neuronal elegido.

**Cómo realizar esta acción:** el código de entrenamiento debe guardar el vocabulario/tokenizador o preprocesamiento, el modelo, la lista ordenada de etiquetas y la versión de los datos. El servicio de inferencia debe aplicar exactamente el mismo preprocesamiento que se utilizó durante el entrenamiento.

No se deben afirmar métricas hasta ejecutar la evaluación. Registrar, al menos, exactitud, F1 macro, resultados por intención y matriz de confusión. Revisar manualmente falsos positivos y falsos negativos, prestando atención a respuestas incorrectas que pudieran interpretarse como consejo clínico.

### Acción 3.3: determinar cuándo no confiar en la predicción

Una predicción siempre puede estar equivocada. El sistema debe saber cuándo no encontró suficiente evidencia para responder.

**Cómo realizar esta acción:** usar las predicciones y la confianza obtenidas en el conjunto de validación para elegir un umbral. El umbral debe derivarse de pruebas, no escogerse como garantía arbitraria. Si la confianza está por debajo del umbral, pedir que la persona reformule la pregunta o mostrar información de contacto. Evaluar también frases ambiguas, vacías, demasiado largas y fuera del tema.

## Fase 4: publicar un servicio de inferencia

### Acción 4.1: definir una interfaz estable

Un contrato inicial posible sería:

**Petición**

```http
POST /api/asistente
Content-Type: application/json
```

```json
{
  "pregunta": "¿Qué opciones tienen para reemplazar una muela?"
}
```

**Respuesta**

```json
{
  "intencion": "consultar_tratamiento",
  "confianza": 0.92,
  "area": "servicios",
  "respuesta": "La clínica ofrece opciones de tratamiento. Una valoración profesional permite revisar cuál es adecuada para cada caso."
}
```

El valor de confianza del ejemplo es ilustrativo; no representa una medición de este proyecto.

**Cómo realizar esta acción:** acordar nombres y tipos de campos entre backend y frontend, y documentar los errores HTTP. El servidor debe validar que `pregunta` sea texto no vacío y de longitud razonable, cargar el artefacto del modelo y devolver una etiqueta que exista en el catálogo. La aplicación debe mostrar como texto plano las respuestas; no insertar HTML recibido del servicio.

### Acción 4.2: controlar errores y datos

**Cómo realizar esta acción:**

- No registrar el texto completo de cada consulta sin una necesidad aprobada y una política de privacidad definida.
- Proteger cualquier clave de proveedor en variables de entorno del servidor; nunca incluir secretos en JavaScript público.
- Limitar la cantidad y el tamaño de solicitudes según el servicio elegido.
- Devolver errores claros con códigos HTTP adecuados. El navegador debe poder distinguir una respuesta válida de un error del servidor.
- Evitar que el endpoint se convierta en un canal para enviar datos personales innecesarios.

## Fase 5: conectar React con el servicio

### Acción 5.1: reemplazar la resolución local de la respuesta

Actualmente `src/components/common/AsistenteFlotante.jsx` obtiene el texto y llama de forma síncrona a `window.Asistente.responder(t)`. Después de la llamada, presenta el texto, busca una navegación en `MAPA_SECCION` y lo entrega al avatar.

**Cómo realizar esta acción:** cambiar esa parte para que `preguntar` espere la respuesta HTTP del servicio. El flujo de la interfaz debe:

1. Validar que se haya escrito una pregunta.
2. Activar el estado de carga que ya representa `pensando`.
3. Enviar el texto al endpoint.
4. Comprobar el estado HTTP y validar los campos recibidos antes de mostrarlos.
5. Mostrar `respuesta` y convertir `area` en el enlace correspondiente con `MAPA_SECCION`.
6. Pronunciar la respuesta con `Avatar.speak()` si la voz está habilitada.
7. Quitar el estado de carga tanto si hubo respuesta como si ocurrió un error.

No bloquear la interfaz con una espera artificial para simular una predicción: el indicador debe reflejar la solicitud real.

### Acción 5.2: definir los estados de error y de baja confianza

**Cómo realizar esta acción:** mostrar mensajes diferentes cuando el servicio no responde, devuelve un formato inválido o indica una confianza insuficiente. No presentar un error técnico como si fuera una respuesta correcta. Proponer una acción comprensible, como volver a intentar, reformular la consulta o ir a Contacto.

El dictado de voz del navegador ya termina entregando su transcripción al mismo flujo de pregunta. Por eso, una vez cambiada la función `preguntar`, se debe probar tanto texto escrito como texto dictado para comprobar que ambos usan el modelo.

### Acción 5.3: conservar la separación entre entender y hablar

El clasificador devuelve la intención y el contenido apropiado; el avatar solo representa y pronuncia la respuesta.

**Cómo realizar esta acción:** dejar `Avatar.speak(respuesta)` después de validar la respuesta. No pasar el audio ONNX de Piper al clasificador ni esperar que `CONFIG_AVATAR` modifique las intenciones. La respuesta hablada y la respuesta escrita deben mostrar el mismo contenido aprobado.

## Fase 6: verificar la integración

### Acción 6.1: probar el modelo sin interfaz

**Cómo realizar esta acción:** preparar una lista separada de preguntas de prueba etiquetadas y ejecutar la inferencia directamente contra el modelo o endpoint. Comprobar intención, confianza, casos ambiguos y mensajes fuera de alcance. Registrar resultados y errores; no modificar las etiquetas de prueba para hacer que coincidan con el modelo.

### Acción 6.2: probar el endpoint

Comprobar peticiones válidas e inválidas, como pregunta vacía, tipo de dato incorrecto, texto excesivamente largo, confianza baja y modelo no disponible. Verificar que la salida respete siempre el contrato acordado.

### Acción 6.3: probar el recorrido completo en la web

Probar al menos una consulta de cada intención:

- Escribir una pregunta y enviarla con el botón.
- Repetir una consulta usando Enter.
- Dictar una pregunta y verificar que se envíe al mismo servicio.
- Confirmar que el texto, el enlace de sección y la voz correspondan a una única predicción.
- Simular el endpoint caído y comprobar que la interfaz muestre un error comprensible y permita recuperarse.
- Probar en móvil y escritorio, además de `npm run build`.

## Fase 7: desplegar y mantener

### Acción 7.1: desplegar web y modelo de forma coordinada

`npm run build` genera una web estática en `dist/`; no despliega por sí solo un servidor de clasificación. El middleware `/api/tts` que se encuentra en `vite.config.js` es para desarrollo y vista previa, no sustituye al endpoint `/api/asistente`.

**Cómo realizar esta acción:** desplegar el backend de inferencia donde se cargue el modelo y configurar el alojamiento web para que las peticiones a `/api/asistente` lleguen a ese backend, o establecer una URL de API adecuada por entorno. Configurar CORS si frontend y backend usan distintos orígenes. Probar una compilación real publicada, no solo el servidor local de Vite.

Si el endpoint de voz `/api/tts` también es necesario en producción, desplegarlo por separado o mantener una alternativa de voz del navegador. La presencia de `Bot/voces/*.onnx` dentro del proyecto no publica automáticamente un servicio de voz.

### Acción 7.2: versionar y actualizar con revisión

**Cómo realizar esta acción:** guardar la versión del modelo, el catálogo de etiquetas, la versión del conjunto de datos y las métricas de evaluación asociadas. Ante nuevas consultas, recopilar solo ejemplos de forma autorizada, revisar las etiquetas con una persona responsable y repetir entrenamiento y pruebas antes de reemplazar el modelo desplegado. No hacer que el sistema “aprenda” automáticamente de cada conversación sin revisión.

## Lista de comprobación final

- [ ] Las intenciones y sus límites están definidos y aprobados.
- [ ] Hay ejemplos de consulta variados y etiquetados; no son solo fragmentos del sitio.
- [ ] Los datos están revisados, sin información personal innecesaria y separados en entrenamiento, validación y prueba.
- [ ] El modelo se evaluó por intención y tiene un comportamiento comprobado para consultas ambiguas.
- [ ] Existe un servicio o runtime que carga el modelo y publica un contrato estable.
- [ ] React usa el resultado validado del modelo tanto para texto como para dictado.
- [ ] Confianza baja, errores del servicio y ausencia de conexión se manejan visiblemente.
- [ ] Las respuestas son contenido aprobado y no se presentan como diagnóstico.
- [ ] El backend está desplegado junto con la web, con configuración de red y privacidad adecuada.
- [ ] Se probó la compilación publicada; la voz TTS se verificó como una función separada.
