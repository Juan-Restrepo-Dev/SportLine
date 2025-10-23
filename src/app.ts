import 'reflect-metadata';
import express from 'express';
import { buildAuthModule } from './modules/auth/infrastructure/composition.js';
import { UserSequelizeRepository } from './modules/auth/infrastructure/repositories/user-sequelize.repository.js';
import { UserModel } from './modules/auth/infrastructure/models/user.model.js';
import { buildProductsModule } from './modules/products/infrastructure/composition.js';
import { buildClientsModule } from './modules/clients/infrastructure/composition.js';
import { buildOrdersModule } from './modules/orders/infrastructure/composition.js';
import swaggerUi from 'swagger-ui-express';
import openapi from './docs/openapi.json' with { type: 'json' };

export const app = express();
app.use(express.json());

const userRepo = new UserSequelizeRepository(UserModel);
app.use('/api/v1/auth', buildAuthModule(userRepo));
app.use('/api/v1/products', buildProductsModule());
app.use('/api/v1/clients', buildClientsModule());
app.use('/api/v1/orders', buildOrdersModule());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapi));
