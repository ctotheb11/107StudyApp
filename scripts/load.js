// Loads the app's engine and data into Node the same way the browser does (as globals).
const path = require("path");
globalThis.window = globalThis;
const APP = path.join(__dirname, "..", "app");
require(path.join(APP, "js/engine.js"));
["meta", "q-regulations", "q-airspace", "q-weather-loading", "q-operations", "q-faa-samples", "lessons", "facts"]
  .forEach((f) => require(path.join(APP, "data", f + ".js")));
module.exports = { APP, QB: globalThis.QB, META: globalThis.META, Engine: globalThis.Engine, LESSONS: globalThis.LESSONS, FACTS: globalThis.FACTS };
