const { Task } = require('../../models');
exports.create = values => Task.create(values);
exports.list = userId => Task.findAll({
  where: userId ? { userId } : {},
  order: [['createdAt', 'DESC']]
});
exports.findById = id => Task.findByPk(id);
exports.update = async (id, values) => {
  const [, rows] = await Task.update(values, { where: { id }, returning: true });
  return rows[0] || null;
};
exports.remove = id => Task.destroy({ where: { id } });
