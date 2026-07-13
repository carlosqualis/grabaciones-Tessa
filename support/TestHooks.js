require('module-alias/register');
const { Before, After, setDefaultTimeout, Status } = require('@cucumber/cucumber');
const path = require('path');
const utils = require('@utils');
const config = require('./browser.Config');

setDefaultTimeout(60 * 1000);

require('dotenv').config({
    path: path.resolve(__dirname, '../.env'),
});

Before(async () => {
    let browser = await config.getBrowser();
    global.browser = browser;
    await config.configureContext(browser);

    global.context.on('page', async (popup) => {
        await popup.waitForLoadState('load');
        await popup.bringToFront();
        global.page = popup;
    });
});

After(async function (scenario) {
    const failed = scenario.result?.status === Status.FAILED;
    const fileName = await utils.getNameFile(scenario);

    // Screenshot SIEMPRE en fallos; si no fall, respeta el flag SCREENSHOT
    await utils.takeScreenshot(this, fileName, failed);

    // Detiene tracing (guarda solo si fall)
    await utils.stopTracing(this, fileName, failed);

    if (global.page && !global.page.isClosed()) {
        await global.page.close();
    }
    if (global.browser) {
        await global.browser.close();
    }

    await utils.saveVideo(this, fileName);
});
