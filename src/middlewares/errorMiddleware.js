/**
 * Middleware para rotas não encontradas (404)
 */
const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Rota não encontrada: ${req.method} ${req.originalUrl}`,
  });
};

/**
 * Middleware global de tratamento de erros
 */
const errorHandler = (err, req, res, next) => {
  console.error('Erro não tratado:', err);

  // Erro de JSON malformado
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'JSON inválido no corpo da requisição.',
    });
  }

  // Erro de cast do Mongoose (ex: ObjectId inválido)
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Formato de dado inválido.',
    });
  }

  // Erro de duplicidade (unique constraint)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(409).json({
      success: false,
      message: `Já existe um registro com o valor informado para o campo "${field}".`,
    });
  }

  return res.status(500).json({
    success: false,
    message: 'Erro interno do servidor.',
  });
};

module.exports = { notFound, errorHandler };