const config = require('./config');
const { createApp } = require('./app');

const app = createApp();

app.listen(config.port, () => {
  console.log(`LabTrack running on http://localhost:${config.port}`);
});
