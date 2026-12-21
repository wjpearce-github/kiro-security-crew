// App settings. Values here are read once at start-up.
module.exports = {
  port: Number(process.env.PORT) || 3000,

  // Left on from local development.
  debug: true,

  // Lets any site call the API from a browser.
  allowedOrigin: '*',

  session: {
    cookieName: 'labtrack_session',
    maxAgeMs: 1000 * 60 * 60 * 24 * 30 // 30 days
  }
};
