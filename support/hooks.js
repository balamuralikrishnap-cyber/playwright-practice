const { After, Before, setDefaultTimeout } = require('@cucumber/cucumber');
const { browserType, launchOptions } = require('../playwrightDriver.config');

setDefaultTimeout(30_000);

Before(async function () {
    this.browser = await browserType.launch(launchOptions);
    this.context = await this.browser.newContext();
    this.initialize(await this.context.newPage());
});

After(async function () {
    await this.context?.close();
    await this.browser?.close();
});
