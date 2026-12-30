
require("dotenv").config({ quiet: true });

const { defineConfig } = require("cypress");

module.exports = defineConfig({

    viewportWidth: 1440,
    viewportHeight: 900,

    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    requestTimeout: 10000,
    responseTimeout: 30000,

    retries: {
        runMode: 1,
        openMode: 0
    },

    screenshotOnRunFailure: true,
    video: false,

    reporter: "mochawesome",
reporterOptions: {
    reportDir: "cypress/reports/raw",
    overwrite: false,
    html: false,
    json: true,
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false
},

    env: {
        TEST_FULL_NAME: process.env.TEST_FULL_NAME,
        TEST_EMAIL: process.env.TEST_EMAIL,
        TEST_PHONE: process.env.TEST_PHONE,
        TEST_POST_ID: process.env.TEST_POST_ID,
    },

    e2e: {
        baseUrl: "https://www.letsgohalf.com",
        specPattern: "cypress/e2e/**/*.cy.js",
        supportFile: "cypress/support/e2e.js",

        setupNodeEvents(on, config) {
            return config;
        }
    }
});
