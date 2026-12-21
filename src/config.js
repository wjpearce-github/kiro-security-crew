// App settings. Values here are read once at start-up.
module.exports = {
  port: Number(process.env.PORT) || 3000,

  // Off unless LABTRACK_DEBUG=true is set (local development only).
  debug: process.env.LABTRACK_DEBUG === 'true',

  // Lets any site call the API from a browser.
  allowedOrigin: '*',

  session: {
    cookieName: 'labtrack_session',
    maxAgeMs: 1000 * 60 * 60 * 24 * 30 // 30 days
  }
};
