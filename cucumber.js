module.exports = {
    default: {
        paths: ['features/**/*.feature'],
        require: ['support/**/*.js', 'features/step-definitions/**/*.js'],
        format: ['progress', 'summary', 'html:reports/cucumber-report.html'],
        publishQuiet: true
    }
};
