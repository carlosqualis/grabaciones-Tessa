const headless = process.env.HEADLESS === 'true';
const recordVideo = process.env.VIDEO === 'true';
const trace = process.env.TRACE === 'true';
const browserType = process.env.BROWSER_TYPE || 'chromium';
const device = process.env.DEVICE || 'chromium';
const isMobile = process.env.MOBILE === 'true';
const config = require('../playwright.config');

const getBrowser = async () => {
    const browser = await require('@playwright/test')[browserType].launch({
        headless: headless,
    });
    return browser;
};

/**
 * @param {import('@playwright/test').Browser} browser
 */
const configureContext = async (browser) => {
    let devices = isMobile ? device : browserType;
    /** @type {import('@playwright/test').BrowserContextOptions} */
    let contextOptions = config.projects.find((project) => project.name === devices)?.use || {};
    contextOptions.ignoreHTTPSErrors = true;
    if (recordVideo) {
        contextOptions.recordVideo = { dir: './output/videos/' };
    }
    let context = await browser.newContext(contextOptions);
    global.context = context;
    global.page = await context.newPage();

    if (trace) {
        await context.tracing.start({ screenshots: true, snapshots: true, sources: true });
    }
};

module.exports = {
    getBrowser,
    configureContext,
};
