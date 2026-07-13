require('module-alias/register');
const elements = require('@locators/pageName.locators').locators;

class actions {
    async navigate() {
        const url = process.env.WEB_URL;
        if (!url) throw new Error('WEB_URL environment variable is not defined');
        await global.page.goto(url);
    }

    // async clickX() { await elements.xLocator().click(); }
    // async typeX(data) { await elements.xLocator().fill(data); }
}

module.exports = { actions };
