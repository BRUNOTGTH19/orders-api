require('dotenv').config();

const app = require('./app');
const { connectDatabase } = require('./config/database');

const PORT = process.env.PORT || 3000;

/**
 * Inicializa o servidor após conectar ao banco de dados
 */
const startServer = async () => {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
    console.log(`📄 Documentação Swagger: http://localhost:${PORT}/api-docs`);
  });
};

startServer().catch(err => console.error('ERRO FATAL:', err.message));