require('dotenv').config({ quiet: true });
module.exports = {
  development: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 5432),
    database: process.env.DB_NAME || 'fullstack_db',
    username: process.env.DB_USER || 'fullstack_user',
    password: process.env.DB_PASSWORD,
    dialect: 'postgres',
    logging: false
  }
};
