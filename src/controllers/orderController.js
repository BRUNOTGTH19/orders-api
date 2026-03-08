const { Order, Item } = require('../models/Order');

/**
 * Faz o mapeamento (mapping) do body recebido para o formato do banco de dados
 * numeroPedido -> orderId | valorTotal -> value | dataCriacao -> creationDate
 * items[].idItem -> productId | items[].quantidadeItem -> quantity | items[].valorItem -> price
 */
const mapRequestToOrder = (body) => {
  const { numeroPedido, valorTotal, dataCriacao, items } = body;
  return {
    orderId: numeroPedido,
    value: valorTotal,
    creationDate: new Date(dataCriacao),
    items: items.map((item) => ({
      productId: item.idItem,
      quantity: item.quantidadeItem,
      price: item.valorItem,
    })),
  };
};

// ─────────────────────────────────────────────
// POST /order — Criar novo pedido
// ─────────────────────────────────────────────
const createOrder = async (req, res) => {
  try {
    const { numeroPedido, valorTotal, dataCriacao, items } = req.body;

    if (!numeroPedido || valorTotal === undefined || !dataCriacao || !items) {
      return res.status(400).json({
        success: false,
        message: 'Campos obrigatórios ausentes: numeroPedido, valorTotal, dataCriacao, items.',
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'O campo items deve ser um array com pelo menos um item.',
      });
    }

    // Verifica se já existe pedido com o mesmo numeroPedido
    const existing = await Order.findOne({ where: { orderId: numeroPedido } });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: `Já existe um pedido com o numeroPedido "${numeroPedido}".`,
      });
    }

    const orderData = mapRequestToOrder(req.body);

    // Cria o pedido
    const order = await Order.create(orderData);

    // Cria os items associados
    const itemsData = orderData.items.map((item) => ({
      ...item,
      orderId: order.orderId,
    }));
    const createdItems = await Item.bulkCreate(itemsData);

    return res.status(201).json({
      success: true,
      message: 'Pedido criado com sucesso.',
      data: { ...order.toJSON(), items: createdItems },
    });
  } catch (error) {
    console.error('Erro ao criar pedido:', error);
    return res.status(500).json({ success: false, message: 'Erro interno do servidor.' });
  }
};

// ─────────────────────────────────────────────
// GET /order/:orderId — Buscar pedido por ID
// ─────────────────────────────────────────────
const getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({
      where: { orderId },
      include: [{ model: Item, as: 'items' }],
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: `Pedido "${orderId}" não encontrado.`,
      });
    }

    return res.status(200).json({ success: true, data: order });
  } catch (error) {
    console.error('Erro ao buscar pedido:', error);
    return res.status(500).json({ success: false, message: 'Erro interno do servidor.' });
  }
};

// ─────────────────────────────────────────────
// GET /order/list — Listar todos os pedidos
// ─────────────────────────────────────────────
const listOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      include: [{ model: Item, as: 'items' }],
      order: [['creationDate', 'DESC']],
    });

    return res.status(200).json({
      success: true,
      total: orders.length,
      data: orders,
    });
  } catch (error) {
    console.error('Erro ao listar pedidos:', error);
    return res.status(500).json({ success: false, message: 'Erro interno do servidor.' });
  }
};

// ─────────────────────────────────────────────
// PUT /order/:orderId — Atualizar pedido
// ─────────────────────────────────────────────
const updateOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { numeroPedido, valorTotal, dataCriacao, items } = req.body;

    if (!numeroPedido && valorTotal === undefined && !dataCriacao && !items) {
      return res.status(400).json({
        success: false,
        message: 'Nenhum campo para atualizar foi fornecido.',
      });
    }

    const order = await Order.findOne({ where: { orderId } });
    if (!order) {
      return res.status(404).json({
        success: false,
        message: `Pedido "${orderId}" não encontrado.`,
      });
    }

    // Atualiza campos do pedido
    if (numeroPedido) order.orderId = numeroPedido;
    if (valorTotal !== undefined) order.value = valorTotal;
    if (dataCriacao) order.creationDate = new Date(dataCriacao);
    await order.save();

    // Atualiza items se fornecidos
    if (items) {
      if (!Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'O campo items deve ser um array com pelo menos um item.',
        });
      }
      await Item.destroy({ where: { orderId: order.orderId } });
      const itemsData = items.map((item) => ({
        orderId: order.orderId,
        productId: item.idItem,
        quantity: item.quantidadeItem,
        price: item.valorItem,
      }));
      await Item.bulkCreate(itemsData);
    }

    const updated = await Order.findOne({
      where: { orderId: order.orderId },
      include: [{ model: Item, as: 'items' }],
    });

    return res.status(200).json({
      success: true,
      message: 'Pedido atualizado com sucesso.',
      data: updated,
    });
  } catch (error) {
    console.error('Erro ao atualizar pedido:', error);
    return res.status(500).json({ success: false, message: 'Erro interno do servidor.' });
  }
};

// ─────────────────────────────────────────────
// DELETE /order/:orderId — Deletar pedido
// ─────────────────────────────────────────────
const deleteOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({ where: { orderId } });
    if (!order) {
      return res.status(404).json({
        success: false,
        message: `Pedido "${orderId}" não encontrado.`,
      });
    }

    await Item.destroy({ where: { orderId } });
    await order.destroy();

    return res.status(200).json({
      success: true,
      message: `Pedido "${orderId}" deletado com sucesso.`,
    });
  } catch (error) {
    console.error('Erro ao deletar pedido:', error);
    return res.status(500).json({ success: false, message: 'Erro interno do servidor.' });
  }
};

module.exports = { createOrder, getOrderById, listOrders, updateOrder, deleteOrder };