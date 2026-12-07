const AppError = require('../utils/AppError');
exports.notFound = (req, res, next) => next(new AppError(404, 'Rute tidak ditemukan'));
exports.handle = (err, req, res, next) => {
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({ message: 'Email sudah terdaftar' });
  }
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(404).json({ message: 'User tidak ditemukan' });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'JSON tidak valid' });
  }
  if (err instanceof AppError) return res.status(err.status).json({ message: err.message });
  console.error(err.message);
  res.status(500).json({ message: 'Terjadi kesalahan server' });
};
