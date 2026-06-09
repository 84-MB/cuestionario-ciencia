# Colector Anónimo con Google Apps Script

Este directorio deja preparado un flujo simple para guardar respuestas anónimas del cuestionario en Google Sheets.

## Qué guarda

- Fecha y hora del envío
- ID aleatorio del envío
- Perfil principal y secundario
- Afinidad por eje y por perfil
- Respuestas `q1..q40` y `f1..f8`
- Un respaldo JSON compacto del envío completo

## Qué no guarda por defecto

- Nombre
- Correo
- IP
- Identificadores personales directos

## Pasos

1. Crea una hoja de cálculo nueva en Google Sheets.
2. Copia el ID de la hoja desde la URL.
3. Abre `Extensiones > Apps Script`.
4. Reemplaza el contenido de `Code.gs` por el archivo de este directorio.
5. Si quieres, añade también [appsscript.json](/C:/Users/HP/Desktop/repos-github-84-MB/cuestionario-ciencia/google-apps-script/appsscript.json) como manifiesto para dejar `V8` y la zona horaria definidas.
6. Sustituye `SPREADSHEET_ID` por el ID real de tu hoja.
7. Guarda el proyecto.
8. Ve a `Implementar > Nueva implementación > Aplicación web`.
9. Usa `Ejecutar como: tú`.
10. Usa `Quién tiene acceso: Cualquiera`.
11. Copia la URL de la aplicación web.
12. En [collector-config.js](/C:/Users/HP/Desktop/repos-github-84-MB/cuestionario-ciencia/collector-config.js), cambia:

```js
window.QUIZ_COLLECTOR_CONFIG = {
  enabled: true,
  endpoint: "TU_URL_DE_APPS_SCRIPT",
  quizVersion: "2026-06-09"
};
```

12. Publica los cambios en GitHub Pages.

## Nota

El frontend envía los datos con `fetch(..., { mode: "no-cors" })` para que el cuestionario siga funcionando desde GitHub Pages sin pedir infraestructura adicional. Aunque el navegador no lea la respuesta del script, el registro sí se guarda en la hoja si la URL está bien desplegada.
