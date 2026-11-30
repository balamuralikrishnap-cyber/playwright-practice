const { chromium, firefox, webkit } = require('@playwright/test');

const browserName = process.env.PW_BROWSER || 'chromium';
const browsers = { chromium, firefox, webkit };

if (!browsers[browserName]) {
    throw new Error(
        `Unsupported browser "${browserName}". Use chromium, firefox, or webkit.`
    );
}

module.exports = {
    browserType: browsers[browserName],
    launchOptions: {
        headless: process.env.PW_HEADLESS
            ? process.env.PW_HEADLESS !== 'false'
            : process.env.CI === 'true',
        ...(process.env.PW_EXECUTABLE_PATH
            ? { executablePath: process.env.PW_EXECUTABLE_PATH }
            : {})
    }
};
