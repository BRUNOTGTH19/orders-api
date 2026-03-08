const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Orders API',
      version: '1.0.0',
      description:
        'API para gerenciamento de pedidos. Realiza mapeamento automático dos campos de entrada (numeroPedido, valorTotal, dataCriacao, items) para o formato interno do banco de dados (orderId, value, creationDate, items).',
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor local',
      },
    ],
    components: {
      schemas: {
        ItemRequest: {
          type: 'object',
          required: ['idItem', 'quantidadeItem', 'valorItem'],
          properties: {
            idItem: { type: 'number', example: 2434 },
            quantidadeItem: { type: 'number', example: 1 },
            valorItem: { type: 'number', example: 1000 },
          },
        },
        OrderRequest: {
          type: 'object',
          required: ['numeroPedido', 'valorTotal', 'dataCriacao', 'items'],
          properties: {
            numeroPedido: { type: 'string', example: 'v10089015vdb-01' },
            valorTotal: { type: 'number', example: 10000 },
            dataCriacao: {
              type: 'string',
              format: 'date-time',
              example: '2023-07-19T12:24:11.5299601+00:00',
            },
            items: {
              type: 'array',
              items: { $ref: '#/components/schemas/ItemRequest' },
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

module.exports = swaggerJsdoc(options);