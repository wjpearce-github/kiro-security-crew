// App settings. Values here are read once at start-up.
module.exports = {
  port: Number(process.env.PORT) || 3000,

  // Left on from local development.
  debug: true,

  // Sites allowed to call the API from a browser (comma-separated ALLOWED_ORIGINS). Empty means none.
  allowedOrigins: (process.env.ALLOWED_ORIGINS || '').split(',').map((o) => o.trim()).filter(Boolean),

  session: {
    cookieName: 'labtrack_session',
    maxAgeMs: 1000 * 60 * 60 * 24 * 30 // 30 days
  }
};
