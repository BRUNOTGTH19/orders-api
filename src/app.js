const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const orderRoutes = require('./routes/orderRoutes');
const { notFound, errorHandler } = require('./middlewares/errorMiddleware');

const app = express();

// ─── Middlewares globais ───────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Documentação Swagger ──────────────────────
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ─── Rotas ────────────────────────────────────
app.use('/order', orderRoutes);

// Rota raiz — health check
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Orders API está funcionando!',
    docs: 'http://localhost:3000/api-docs',
  });
});

// ─── Middlewares de erro ───────────────────────
app.use(notFound);
app.use(errorHandler);

module.exports = app;