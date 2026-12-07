const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const routes = require('./routes');
const errors = require('./middlewares/errors');

const app = express();
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:5174'] }));
app.use(express.json());
app.use(morgan('dev'));
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api', routes);
app.use(errors.notFound);
app.use(errors.handle);
module.exports = app;
