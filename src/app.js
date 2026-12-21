const path = require('node:path');
const express = require('express');
const config = require('./config');
const { createStore } = require('./store');

function createApp({ store = createStore() } = {}) {
  const app = express();

  app.disable('x-powered-by');
  app.use((req, res, next) => {
    res.set({
      'Content-Security-Policy': "default-src 'self'; frame-ancestors 'none'",
      'Strict-Transport-Security': 'max-age=15552000; includeSubDomains',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer'
    });
    next();
  });

  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));

  // Cross-origin access for the API.
  app.use('/api', (req, res, next) => {
    res.set('Access-Control-Allow-Origin', config.allowedOrigin);
    res.set('Access-Control-Allow-Credentials', 'true');
    next();
  });

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/api/labs', (req, res) => {
    res.json(store.listLabs());
  });

  app.post('/api/labs', (req, res) => {
    const { title, track } = req.body || {};
    if (typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'title is required' });
    }
    const lab = store.addLab({ title: title.trim(), track: track || 'General' });
    res.status(201).json(lab);
  });

  app.post('/api/labs/:id/complete', (req, res) => {
    const lab = store.completeLab(Number(req.params.id));
    if (!lab) return res.status(404).json({ error: 'lab not found' });
    res.json(lab);
  });

  // Demo sign-in: any username, no password. Sets a session cookie.
  app.post('/api/login', (req, res) => {
    const { username } = req.body || {};
    if (typeof username !== 'string' || username.trim() === '') {
      return res.status(400).json({ error: 'username is required' });
    }
    const token = store.createSession(username.trim());
    res.cookie(config.session.cookieName, token, {
      maxAge: config.session.maxAgeMs
    });
    res.json({ username: username.trim() });
  });

  app.get('/api/me', (req, res) => {
    const token = readCookie(req, config.session.cookieName);
    const session = token && store.getSession(token);
    if (!session) return res.status(401).json({ error: 'not signed in' });
    res.json({ username: session.username });
  });

  // Route that fails on purpose, used to check error handling.
  app.get('/api/crash', () => {
    throw new Error('Something went wrong while loading labs');
  });

  app.use((err, req, res, next) => {
    if (config.debug) {
      return res.status(500).send(`<pre>${err.stack}</pre>`);
    }
    res.status(500).json({ error: 'internal error' });
  });

  return app;
}

function readCookie(req, name) {
  const header = req.headers.cookie || '';
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}

module.exports = { createApp };
