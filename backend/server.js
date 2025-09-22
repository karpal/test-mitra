const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const sequelize = require('./config/db');
const { Doc, Pakan, DoOrder, Penagihan, User } = require('./models');

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected');
    await sequelize.sync();
  } catch (err) {
    console.error('DB connection error', err);
  }
})();

// Auth
app.use('/api/auth', require('./routes/auth'));
const auth = require('./middleware/auth');

// Protected routes
app.use('/api/doc', auth('admin'), require('./routes/doc'));
app.use('/api/pakan', auth('admin'), require('./routes/pakan'));
app.use('/api/do', auth(), require('./routes/do'));
app.use('/api/penagihan', auth(), require('./routes/penagihan'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
