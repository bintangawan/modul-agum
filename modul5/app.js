const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');

const app = express();
const secret = process.env.JWT_SECRET;
if (!secret || Buffer.byteLength(secret) < 32) {
  throw new Error('JWT_SECRET harus berisi minimal 32 byte acak');
}
app.use(express.json());
app.get('/', (req, res) => res.send('API autentikasi berjalan'));

function sign(user) {
  return jwt.sign({ sub: String(user.id), email: user.email, name: user.name },
    secret, { algorithm: 'HS256', expiresIn: process.env.JWT_EXPIRES_IN || '1h' });
}

function authenticate(req, res, next) {
  const token = /^Bearer ([^\s]+)$/i.exec(req.get('Authorization') || '')?.[1];
  if (!token) return res.status(401).json({ message: 'Token diperlukan' });
  try {
    req.user = jwt.verify(token, secret, { algorithms: ['HS256'] });
    next();
  } catch {
    res.status(401).json({ message: 'Token tidak valid atau kedaluwarsa' });
  }
}

app.post('/register', async (req, res) => {
  const { name, email, password } = req.body || {};
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!cleanName || cleanName.length > 100 || cleanEmail.length > 150 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) ||
      typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ message: 'Nama, email, atau kata sandi tidak valid' });
  }
  const hash = await bcrypt.hash(password, 10);
  const { rows } = await db.query(
    'INSERT INTO public.users(name, email, password_hash) VALUES($1, $2, $3) ' +
    'RETURNING id, name, email, created_at', [cleanName, cleanEmail, hash]
  );
  const user = rows[0];
  res.status(201).json({ message: 'Register berhasil', user, token: sign(user) });
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || !email.trim() ||
      typeof password !== 'string' || !password || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ message: 'Email dan kata sandi wajib diisi' });
  }
  const { rows } = await db.query(
    'SELECT id, name, email, password_hash FROM public.users WHERE email = $1',
    [email.trim().toLowerCase()]
  );
  const account = rows[0];
  if (!account || !(await bcrypt.compare(password, account.password_hash))) {
    return res.status(401).json({ message: 'Email atau kata sandi salah' });
  }
  const { id, name } = account;
  const user = { id, name, email: account.email };
  res.json({ message: 'Login berhasil', user, token: sign(user) });
});

app.get('/users', authenticate, async (req, res) => {
  const { rows } = await db.query('SELECT id, name, email, created_at FROM public.users ORDER BY id');
  res.json({ currentUser: req.user, users: rows });
});

app.use((err, req, res, next) => {
  if (err.code === '23505') return res.status(409).json({ message: 'Email sudah terdaftar' });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'JSON tidak valid' });
  console.error(err.message);
  res.status(500).json({ message: 'Terjadi kesalahan server' });
});

const port = Number(process.env.PORT || 3000);
db.query('SELECT 1').then(() => {
  console.log('Koneksi PostgreSQL berhasil');
  app.listen(port, '127.0.0.1', () => console.log('Server aktif di http://127.0.0.1:' + port));
}).catch(err => {
  console.error('Koneksi PostgreSQL gagal:', err.message);
  process.exitCode = 1;
  db.end();
});
