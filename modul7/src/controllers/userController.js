const bcrypt = require('bcryptjs');
const users = require('../services/userService');
const AppError = require('../utils/AppError');
const { text, uuid } = require('../utils/input');

exports.create = async (req, res) => {
  const body = req.body || {};
  const name = text(body.name, 'name', 255);
  const email = text(body.email, 'email', 255).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new AppError(400, 'email tidak valid');
  const password = body.password;
  if (typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) {
    throw new AppError(400, 'password minimal 8 karakter dan maksimal 72 byte');
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const data = await users.create({ name, email, passwordHash });
  res.status(201).json({ message: 'User dibuat', data });
};

exports.list = async (req, res) => {
  res.json({ message: 'OK', data: await users.list() });
};

async function requireUser(req) {
  const id = uuid(req.params.id, 'id');
  const user = await users.findById(id);
  if (!user) throw new AppError(404, 'User tidak ditemukan');
  return user;
}

exports.detail = async (req, res) => {
  res.json({ message: 'OK', data: await requireUser(req) });
};

exports.tasks = async (req, res) => {
  const user = await requireUser(req);
  res.json({ message: 'OK', data: await users.tasksByUser(user.id) });
};
