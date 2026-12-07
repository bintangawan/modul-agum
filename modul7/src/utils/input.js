const AppError = require('./AppError');
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

exports.uuid = (value, field) => {
  if (typeof value !== 'string' || !uuidPattern.test(value)) {
    throw new AppError(400, field + ' harus berupa UUID');
  }
  return value;
};

exports.text = (value, field, max) => {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > max) {
    throw new AppError(400, field + ' wajib diisi, maksimal ' + max + ' karakter');
  }
  return value.trim();
};
