require('module-alias/register');
const { expect } = require('@playwright/test');
const { actions } = require('@actions/pageName.actions');
const elements = require('@locators/pageName.locators').locators;

class PageTask extends actions {
    // async fillFormX(data) { await this.typeX(data.campo); }
    // async validateX() { await expect(elements.xLocator()).toHaveText('...'); }
}

module.exports = new PageTask();
