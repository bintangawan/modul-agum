const express = require('express');
const { sequelize } = require('../models');
const app = express();
const port = Number(process.env.PORT || 4000);

app.use(express.json());
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

sequelize.authenticate().then(() => {
  console.log('Koneksi Sequelize ke PostgreSQL berhasil');
  app.listen(port, '127.0.0.1', () => console.log('Server aktif di http://127.0.0.1:' + port));
}).catch(err => {
  console.error('Koneksi Sequelize gagal:', err.message);
  process.exitCode = 1;
  sequelize.close();
});
