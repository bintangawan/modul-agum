const { User, Task } = require('../../models');
const attributes = ['id', 'name', 'email', 'createdAt'];

exports.create = async values => {
  const user = await User.create(values);
  return Object.fromEntries(attributes.map(key => [key, user[key]]));
};
exports.list = () => User.findAll({ attributes, order: [['createdAt', 'DESC']] });
exports.findById = id => User.findByPk(id, { attributes });
exports.tasksByUser = userId =>
  Task.findAll({ where: { userId }, order: [['createdAt', 'DESC']] });
