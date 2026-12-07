const app = require('./app');
const { sequelize } = require('../models');
const port = Number(process.env.PORT || 4000);

sequelize.authenticate().then(() => {
  app.listen(port, '127.0.0.1', () => console.log('API aktif di http://127.0.0.1:' + port));
}).catch(err => {
  console.error('Koneksi Sequelize gagal:', err.message);
  process.exitCode = 1;
  sequelize.close();
});
