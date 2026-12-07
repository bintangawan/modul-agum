const tasks = require('../services/taskService');
const users = require('../services/userService');
const AppError = require('../utils/AppError');
const { text, uuid } = require('../utils/input');

exports.create = async (req, res) => {
  const body = req.body || {};
  const title = text(body.title, 'title', 120);
  const userId = uuid(body.userId, 'userId');
  if (!(await users.findById(userId))) throw new AppError(404, 'User tidak ditemukan');
  const data = await tasks.create({ title, userId });
  res.status(201).json({ message: 'Task dibuat', data });
};

exports.list = async (req, res) => {
  const userId = req.query.userId === undefined ? undefined : uuid(req.query.userId, 'userId');
  res.json({ message: 'OK', data: await tasks.list(userId) });
};

exports.detail = async (req, res) => {
  const data = await tasks.findById(uuid(req.params.id, 'id'));
  if (!data) throw new AppError(404, 'Task tidak ditemukan');
  res.json({ message: 'OK', data });
};

exports.update = async (req, res) => {
  const id = uuid(req.params.id, 'id');
  const body = req.body || {};
  const patch = {};
  if (Object.hasOwn(body, 'title')) patch.title = text(body.title, 'title', 120);
  if (Object.hasOwn(body, 'done')) {
    if (typeof body.done !== 'boolean') throw new AppError(400, 'done harus boolean');
    patch.done = body.done;
  }
  if (!Object.keys(patch).length) throw new AppError(400, 'Isi title atau done');
  const data = await tasks.update(id, patch);
  if (!data) throw new AppError(404, 'Task tidak ditemukan');
  res.json({ message: 'Task diperbarui', data });
};

exports.remove = async (req, res) => {
  const count = await tasks.remove(uuid(req.params.id, 'id'));
  if (!count) throw new AppError(404, 'Task tidak ditemukan');
  res.status(204).end();
};
