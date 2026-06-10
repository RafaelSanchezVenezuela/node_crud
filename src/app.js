const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');

const productRoutes = require('./routes/product.routes');
const authRoutes = require('./routes/auth.routes');
const { errorHandler } = require('./middlewares/errorHandler');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const healthRoutes = require('./routes/health.routes');

const app = express();

app.use(express.json());
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use(errorHandler);
app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);
app.use('/health', healthRoutes);

module.exports = app;
