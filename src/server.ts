import 'dotenv/config';
import { app } from './app.js';
import { PORT } from './config/server.js';
import { sequelize } from './config/database.js';

const start = async () => {
  await sequelize.authenticate();
  await sequelize.sync({ force: true })
  console.log('The table for the User model was just (re)created!');
  app.listen(PORT, () => {});
  console.log(`Server running on port ${PORT}`);
};

start();

