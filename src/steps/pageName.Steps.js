require('module-alias/register');
const { Given, When, Then } = require('@cucumber/cucumber');
const pageName = require('@tasks/pageName.task');

Given('Abrir la aplicación', async () => {
    await pageName.navigate();
});

// When(/^Seleccionar (.*)$/, async function (valor) { await pageName.clickX(valor) });
// Then(/^Validar (.*)$/, async function () { await pageName.validateX() });
