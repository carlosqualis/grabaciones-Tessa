# AGENTS.md — Instrucciones de arquitectura para agentes de IA

Este archivo describe la arquitectura del framework de automatización basado en Playwright + Cucumber.
El agente que recibe archivos generados por CODEGEN debe leer este documento para saber dónde ubicar cada archivo y cómo conectarlos.

---

## Concepto clave: los archivos se organizan por página

El CODEGEN genera archivos nombrados según la **página de la aplicación** que se grabó (no por flujo ni por escenario).
Si se grabó la página de login, todos los archivos se llaman `login.*`.
Si se grabó la página de checkout, todos se llaman `checkout.*`.

---

## Estructura del proyecto

```
playwright-framework-tessa/
├── src/
│   ├── locators/         ← selectores de elementos, uno por página
│   ├── actions/          ← interacciones con la UI, uno por página
│   ├── tasks/            ← orquestación y aserciones, uno por página
│   └── steps/            ← steps de Cucumber, uno por página
├── features/             ← archivos .feature (Gherkin), uno por página
├── data/                 ← datos de prueba en JSON
├── support/              ← hooks, browser config, utils (NO modificar)
└── .env                  ← variables de entorno (no subir a git)
```

---

## Reglas de naming

El nombre de la página (`pageName`) se usa en todos los archivos de esa página:

| Archivo                              | Ubicación         |
|--------------------------------------|-------------------|
| `pageName.locators.js`               | `src/locators/`   |
| `pageName.actions.js`                | `src/actions/`    |
| `pageName.task.js`                   | `src/tasks/`      |
| `pageName.Steps.js`                  | `src/steps/`      |
| `pageName.feature`                   | `features/`       |
| `pageNameData.json` *(si hay datos)* | `data/`           |

**Ejemplo con la página `login`:**
- `src/locators/login.locators.js`
- `src/actions/login.actions.js`
- `src/tasks/login.task.js`
- `src/steps/login.Steps.js`
- `features/login.feature`

---

## Qué va en cada archivo

### `pageName.locators.js`
Solo selectores. Cada locator es una función que retorna un elemento de Playwright.

```js
let locators = {
    usernameInput: () => global.page.locator('#username'),
    passwordInput: () => global.page.locator('#password'),
    loginButton:   () => global.page.getByRole('button', { name: 'Login' }),
};

module.exports = { locators };
```

**Reglas:**
- Sin lógica, sin imports externos
- Siempre funciones `() =>` (no valores directos)
- `global.page` es la página activa, inyectada por el hook de Cucumber antes de cada escenario

---

### `pageName.actions.js`
Interacciones con la UI. Usa los locators. Sin aserciones.

```js
require('module-alias/register');
const elements = require('@locators/pageName.locators').locators;

class actions {
    async navigate() {
        const url = process.env.WEB_URL;
        if (!url) throw new Error('WEB_URL environment variable is not defined');
        await global.page.goto(url);
    }

    async typeUsername(value) { await elements.usernameInput().fill(value); }
    async typePassword(value) { await elements.passwordInput().fill(value); }
    async clickLogin()        { await elements.loginButton().click(); }
}

module.exports = { actions };
```

**Reglas:**
- Siempre `require('module-alias/register')` al inicio
- Import de locators via `@locators/pageName.locators` — reemplazar `pageName` con el nombre real de la página
- Sin `expect`, sin aserciones — solo interacciones con la UI

---

### `pageName.task.js`
Orquestación de acciones + aserciones. Es lo que consumen los steps.

```js
require('module-alias/register');
const { expect } = require('@playwright/test');
const { actions } = require('@actions/pageName.actions');
const elements = require('@locators/pageName.locators').locators;

class PageTask extends actions {
    async fillLoginForm(data) {
        await this.typeUsername(data.username);
        await this.typePassword(data.password);
    }

    async validateLoginSuccess() {
        await expect(elements.welcomeMessage()).toBeVisible();
    }
}

module.exports = new PageTask();
```

**Reglas:**
- Siempre `require('module-alias/register')` al inicio
- Extiende la clase `actions` de la misma página
- Importa locators cuando necesita hacer aserciones
- Se exporta como instancia (`new PageTask()`)
- Reemplazar `pageName` con el nombre real de la página en todos los imports

---

### `pageName.Steps.js`
Steps de Cucumber. Conecta el Gherkin con el task.

```js
require('module-alias/register');
const { Given, When, Then } = require('@cucumber/cucumber');
const pageName = require('@tasks/pageName.task');

Given('Abrir la aplicación', async () => {
    await pageName.navigate();
});

When(/^Ingresar usuario (.*)$/, async function (usuario) {
    await pageName.typeUsername(usuario);
});

Then('Validar acceso exitoso', async () => {
    await pageName.validateLoginSuccess();
});
```

**Reglas:**
- Siempre `require('module-alias/register')` al inicio
- Import del task via `@tasks/pageName.task` — reemplazar `pageName` con el nombre real
- La variable que importa el task se llama igual que la página (`login`, `checkout`, etc.)
- Los textos de los steps deben coincidir exactamente con los del `.feature`

---

### `pageName.feature`
Escenarios en Gherkin. Los textos de los steps deben coincidir exactamente con los definidos en el Steps file.

```gherkin
@scenario_abc123 @regression
Feature: pageName - Descripción de la página

    Como usuario de la aplicación
    Quiero interactuar con la página
    Para validar su comportamiento

    Background:
        Given Abrir la aplicación

    @smoke
    Scenario: Descripción del escenario
        When Ingresar usuario testUser
        Then Validar acceso exitoso
```

**Reglas:**
- El tag `@scenario_abc123` es el ID del escenario en Tessa — lo incluye el CODEGEN automáticamente
- El tag `@regression` siempre presente

---

## Aliases disponibles

Definidos en `package.json` (`_moduleAliases`) y en `jsconfig.json` (`paths`):

| Alias       | Resuelve a         |
|-------------|--------------------|
| `@locators` | `src/locators/`    |
| `@actions`  | `src/actions/`     |
| `@tasks`    | `src/tasks/`       |
| `@steps`    | `src/steps/`       |
| `@utils`    | `support/utils.js` |
| `@data`     | `data/`            |

---

## Cómo integrar una nueva página

El CODEGEN entrega archivos ya nombrados por página. Colocar cada archivo en su ruta correspondiente **sin crear carpetas nuevas**:

1. `src/locators/login.locators.js`
2. `src/actions/login.actions.js`
3. `src/tasks/login.task.js`
4. `src/steps/login.Steps.js`
5. `features/login.feature`

---

## Cuándo hacer merge vs copia directa

| Situación | Acción |
|-----------|--------|
| El archivo destino **no existe** | Copiar directo — sin modificaciones |
| El archivo destino **ya existe** | Merge inteligente — no duplicar locators, steps ni escenarios existentes |

En el merge, el agente recibe el archivo existente y el nuevo, y produce un archivo unificado que preserva lo anterior y agrega lo nuevo sin romper nada.

---

## Infraestructura existente (no modificar)

| Archivo                     | Qué hace                                           |
|-----------------------------|----------------------------------------------------|
| `support/TestHooks.js`      | Abre y cierra el browser. Inyecta `global.page`    |
| `support/browser.Config.js` | Configura el browser según variables de entorno    |
| `support/utils.js`          | Screenshots, videos, tracing                       |
| `cucumber.json`             | Carga automática de todos los archivos via glob    |
| `.env`                      | Variables de entorno (`WEB_URL`, `HEADLESS`, etc.) |

`global.page` es inyectado por `TestHooks.js` antes de cada escenario — no inicializar en ningún archivo de página.
