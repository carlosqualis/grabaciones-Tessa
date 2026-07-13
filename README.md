# POC-Playwright 

## Descripción 📚
Este repositorio contiene una prueba de concepto (PoC) para el uso de Playwright en proyectos de automatización de pruebas, utilizando Cucumber, reportería Allure y Node.js.

**👉 El siguiente botón te llevará a la documentación oficial del proyecto:**

[![Documentación Oficial](https://img.shields.io/badge/📘%20Ver%20Documentación-Qualis%20Lab-blue)](https://qualis-lab-qa.github.io/DOC_Playwright#home)

Este proyecto se centra en explorar las capacidades de Playwright, un marco de automatización de pruebas moderno para navegadores web. La PoC incluye ejemplos básicos de escritura de pruebas utilizando Playwright para interactuar con navegadores como Chrome, Firefox y WebKit, junto con Cucumber para escribir pruebas en lenguaje natural.


## Instalación 🛠️

1. Clona este repositorio en tu máquina local:
```
git clone https://github.com/Qualis-Lab-QA/Template-Playwright
```

2. Navega al directorio del proyecto:
```
cd "Nombre de carpeta del proyecto"
```

3. Instala playwright:
```
npx playwright install
```

4. Instala las dependencias utilizando npm:
```
npm install
```

5. Instala extensión de Cucumber en VS Code:

Busca en el explorador de extensiones:
```
- Cucumber - Cucumber
- Playwright Test for VSCode - Microsoft
- Playwright Test Snippets - Marl Skeleton
- Gherkin Beautifier - Siarhei Kuchuk
- Test Cucumber (Gherkin) Full Support - Robin GROSS
```

6. Configura la extensión de Cucumber en VS Code:
Una vez instalada la extensión, hay que ingresar la siguiente configuración en VS Code.
Abre las configuraciones de la extensión y edita el archivo `settings.json` con el siguiente código:

```
{
    "cucumberautocomplete.steps": [
        "cypress/e2e/step_definitions/*.js",
        "src/step_definitions/*.js",
        "src/steps/*.js"
    ],
    "cucumberautocomplete.syncfeatures": "features/*.feature",
    "[javascript]": {
        "editor.defaultFormatter": "vscode.typescript-language-features"
    },
    "cucumberautocomplete.onTypeFormat": true,
    "cucumberautocomplete.strictGherkinCompletion": true,
    "cucumberautocomplete.strictGherkinValidation": true,
    "tabnine.experimentalAutoImports": true,
    "javascript.updateImportsOnFileMove.enabled": "always",
    "playwright.reuseBrowser": true,
    "playwright.showTrace": false,
    "explorer.confirmDragAndDrop": false,
    "codeium.enableConfig": {
        "*": true,
        "javascript": false
    },
    "explorer.confirmDelete": false,
    "git.confirmSync": false,
    "liveServer.settings.donotShowInfoMsg": true
}
```

7. Instalar Java para el reporte ALLURE:
Es necesario instalar Java para Allure.

## Uso 

Una vez que hayas instalado las dependencias, puedes ejecutar las pruebas utilizando los siguientes comandos:
```
npm run test              # Ejecuta las pruebas de Cucumber y genera reporte
npm run test:debug        # Ejecuta las pruebas con formato de consola (progress) y reporte en JSON
npm run test:local        # Ejecuta las pruebas en modo no headless y genera los reportes
npm run test:headless     # Ejecuta las pruebas en modo headless (sin UI) y genera los reportes
npm run test:mobile       # Ejecuta las pruebas en un entorno simulado de móvil
npm run test:tag          # Ejecuta las pruebas con un filtro de tags
npm run generate-report   # Genera y abre el reporte de Allure
```

Para utilizar los tags, debemos ingresar el tag previo al step en el Feature:

```
 @tagEjemplo
        Scenario: Solicitud Chequera
            Given Dirigirse a HomeBanking
```

El comando para disparar el tag es el siguiente:

```
npm run test:tag --tags "@tagEjemplo"
```

# Reportes 🗂️

Cuando las pruebas se ejecutan de manera local o en un pipeline, los reportes se almacenan en las siguientes carpetas:

```
📂 output/
 ┣ 📂 screenshots      ✅ (Capturas de pantalla en caso de fallos)
 ┣ 📂 videos           ✅ (Grabaciones de la ejecución)
 ┣ 📂 allure-report    ✅ (Reporte HTML generado)
 ┗ 📂 allure-results   ✅ (Datos para la generación del reporte)
```

Para abrir el reporte se debe ir a la carpeta "allure-results", dar click derecho en "index.html" y levantarlo como servidor.

## Pipeline ⚙️

Este proyecto incluye ejemplos de configuración de pipelines para ejecutar pruebas automatizadas en entornos CI/CD como GitHub Actions o Jenkins.

Podés encontrar varios archivos `.yml` dentro del proyecto en la carpeta raíz. Estos archivos contienen configuraciones listas para usar o adaptar en tus propios entornos, e incluyen ejemplos como:

- Ejecución por push (`Test Regression on-push`)
- Ejecución manual (`Test Regression on-demand`)
- Ejecución en múltiples navegadores (`Test Regression on-demand All Browsers`)

Cada pipeline realiza lo siguiente:

- Instala Playwright y sus dependencias
- Ejecuta los tests con Cucumber
- Genera reportes con Allure
- Guarda capturas, videos y reportes como artefactos

Además, algunos flujos permiten ajustar parámetros como navegador, grabación de video y screenshots, usando `workflow_dispatch` con inputs.

Para que el pipeline funcione correctamente, es indispensable tener:

- Sistema Operativo compatible (ej. Ubuntu)
- Playwright instalado
- Dependencias del proyecto (`npm install`)
- Java instalado (para Allure)
- Node.js v20

Si vas a crear tu propio pipeline, te recomendamos usar como base alguno de los archivos `.yml` ya disponibles en este repositorio.

## Contribución 🤝

Si deseas contribuir a este proyecto, sigue estos pasos:

1. Haz un fork del repositorio.
2. Crea una rama para tu contribución: `git checkout -b feature/nueva-caracteristica`.
3. Realiza tus cambios y haz commit: `git commit -am 'Añade nueva característica'`.
4. Sube tus cambios a tu repositorio: `git push origin feature/nueva-caracteristica`.
5. Envía una solicitud de extracción (pull request).

## Soporte ❓

Si tienes alguna pregunta o encuentras algún problema, no dudes en abrir un issue en el [repositorio](https://github.com/Khimea/POC-Playwright/issues).

## Licencia 📜

Este proyecto está bajo la Licencia [MIT](https://opensource.org/licenses/MIT).
