module.exports = (sequelize, DataTypes) => {
  const Task = sequelize.define('Task', {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    title: { type: DataTypes.STRING(120), allowNull: false },
    done: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false },
    userId: { type: DataTypes.UUID, allowNull: false }
  });
  Task.associate = ({ User }) => {
    Task.belongsTo(User, { foreignKey: 'userId', as: 'user' });
  };
  return Task;
};
