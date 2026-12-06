const scss = require("postcss-scss");
const imp = require("postcss-import");
const nested = require("postcss-nested").default;
const variables = require("postcss-advanced-variables");
const preset = require("postcss-preset-env");
const reporter = require("postcss-reporter");

module.exports = {
  syntax: scss,
  plugins: [
    imp(),
    variables(),
    nested,
    preset(),
    reporter({
      clearReportedMessages: true,
    }),
  ],
};
