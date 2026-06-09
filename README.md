# Cuestionario sobre concepciones filosóficas de la ciencia

Sitio web estático para compartir un cuestionario divulgativo sobre perfiles de filosofía de la ciencia. El cálculo principal ocurre en el navegador y el modo por defecto sigue siendo local.

## Archivos principales

- `index.html`: estructura del sitio y textos base.
- `styles.css`: diseño visual.
- `app.js`: preguntas, cálculo de afinidad y renderizado de resultados.
- `collector-config.js`: activa o desactiva el guardado anónimo en Google Sheets.
- `google-apps-script/`: material listo para desplegar el colector anónimo.
- `scripts/build_response_sheet.mjs`: genera una hoja `.xlsx` de referencia con el esquema esperado.

## Privacidad

Por defecto, el sitio:

- no solicita nombre, correo ni identificadores directos;
- no guarda respuestas;
- no necesita backend.

Si activas `collector-config.js`, el cuestionario puede enviar respuestas anónimas a Google Sheets. Ese modo tampoco pide nombre ni correo, pero sí deja de ser un flujo puramente local porque registra cada envío en la hoja configurada.

## Nota metodológica

Este cuestionario es exploratorio y divulgativo. No es una prueba psicométrica validada y sus porcentajes deben leerse como afinidades descriptivas, no como diagnósticos ni como mediciones clínicas o académicas.
