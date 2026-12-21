// In-memory data store. Resets every time the server restarts.
const crypto = require('node:crypto');

const seedLabs = [
  { id: 1, title: 'Lock down a storage bucket', track: 'Cloud', done: true },
  { id: 2, title: 'Write a least-privilege access policy', track: 'Identity', done: false },
  { id: 3, title: 'Scan a container image', track: 'DevSecOps', done: false }
];

function createStore() {
  let labs = seedLabs.map((lab) => ({ ...lab }));
  let nextId = labs.length + 1;
  const sessions = new Map();

  return {
    listLabs() {
      return labs;
    },

    addLab({ title, track }) {
      const lab = { id: nextId++, title, track, done: false };
      labs.push(lab);
      return lab;
    },

    completeLab(id) {
      const lab = labs.find((l) => l.id === id);
      if (!lab) return null;
      lab.done = true;
      return lab;
    },

    createSession(username) {
      const token = crypto.randomBytes(24).toString('hex');
      sessions.set(token, { username, createdAt: Date.now() });
      return token;
    },

    getSession(token) {
      return sessions.get(token) || null;
    }
  };
}

module.exports = { createStore };
