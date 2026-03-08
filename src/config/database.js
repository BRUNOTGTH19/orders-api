const { Sequelize } = require('sequelize');

// Conexão com o PostgreSQL
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres',
    logging: false,
  }
);

/**
 * Testa a conexão e sincroniza as tabelas com o banco de dados
 */
const connectDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conectado ao PostgreSQL com sucesso!');

    // Cria as tabelas automaticamente se não existirem
    await sequelize.sync({ alter: true });
    console.log('✅ Tabelas sincronizadas!');
  } catch (error) {
    console.error('❌ Erro ao conectar ao PostgreSQL:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDatabase };