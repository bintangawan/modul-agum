const { Sequelize, DataTypes } = require('sequelize');
const config = require('../config/config').development;

const sequelize = new Sequelize(config);
const User = require('./user')(sequelize, DataTypes);
const Task = require('./task')(sequelize, DataTypes);
User.associate({ Task });
Task.associate({ User });
module.exports = { sequelize, User, Task };
