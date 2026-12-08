const express = require('express');
const app = express();
const PORT = 3000;

// ---------- Middleware 1: logger (applies to ALL routes) ----------
function logger(req, res, next) {
  const now = new Date();
  const date = now.toLocaleDateString('he-IL');
  const time = now.toLocaleTimeString('he-IL');
  console.log(`[${date} ${time}] ${req.method} ${req.originalUrl}`);
  next();
}

// ---------- Middleware 2: authorization (only for /admin) ----------
function checkAdmin(req, res, next) {
  if (req.query.user !== 'admin') {
    return res.status(403).send('Access Denied');
  }
  next();
}

// Apply the logger to every route
app.use(logger);

// ---------- Routes ----------
app.get('/', (req, res) => {
  res.send('ברוכים הבאים לדף הבית!');
});

// Authorization middleware only on /admin
app.get('/admin', checkAdmin, (req, res) => {
  res.send('ברוכים הבאים לעמוד הניהול!');
});

app.get('/public', (req, res) => {
  res.send('זהו דף ציבורי.');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
