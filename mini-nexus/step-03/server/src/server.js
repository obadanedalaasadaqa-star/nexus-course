// Starts the server. app.js describes it, so tests can use the app without starting this file.
const { createApp } = require('./app');

const port = process.env.PORT || 3000;
createApp().listen(port, () => console.log(`Mini-Nexus is running: http://localhost:${port}/api/health`));
