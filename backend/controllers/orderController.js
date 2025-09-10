const asyncHandler = require('express-async-handler');
const Order = require('../models/orderModel');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = asyncHandler(async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    isSubscription,
    subscriptionFrequency,
    quoteRequest,
  } = req.body;

  if (orderItems && orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items');
  } else {
    // Calculate next delivery date for subscription orders
    let nextDeliveryDate;
    if (isSubscription) {
      nextDeliveryDate = new Date();
      
      switch (subscriptionFrequency) {
        case 'weekly':
          nextDeliveryDate.setDate(nextDeliveryDate.getDate() + 7);
          break;
        case 'biweekly':
          nextDeliveryDate.setDate(nextDeliveryDate.getDate() + 14);
          break;
        case 'monthly':
          nextDeliveryDate.setMonth(nextDeliveryDate.getMonth() + 1);
          break;
        case 'quarterly':
          nextDeliveryDate.setMonth(nextDeliveryDate.getMonth() + 3);
          break;
        default:
          nextDeliveryDate.setMonth(nextDeliveryDate.getMonth() + 1);
      }
    }

    const order = new Order({
      orderItems,
      user: req.user._id,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      isSubscription: isSubscription || false,
      subscriptionFrequency: isSubscription ? subscriptionFrequency : undefined,
      nextDeliveryDate: isSubscription ? nextDeliveryDate : undefined,
      quoteRequest: quoteRequest || false,
    });

    const createdOrder = await order.save();

    res.status(201).json(createdOrder);
  }
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate(
    'user',
    'name email'
  );

  if (order) {
    res.json(order);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
// @access  Private
const updateOrderToPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isPaid = true;
    order.paidAt = Date.now();
    order.paymentResult = {
      id: req.body.id,
      status: req.body.status,
      update_time: req.body.update_time,
      email_address: req.body.payer.email_address,
    };

    const updatedOrder = await order.save();

    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    Update order to delivered
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
const updateOrderToDelivered = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.isDelivered = true;
    order.deliveredAt = Date.now();
    order.status = 'delivered';

    const updatedOrder = await order.save();

    // If this is a subscription order, create the next order
    if (order.isSubscription) {
      const nextDeliveryDate = new Date();
      
      switch (order.subscriptionFrequency) {
        case 'weekly':
          nextDeliveryDate.setDate(nextDeliveryDate.getDate() + 7);
          break;
        case 'biweekly':
          nextDeliveryDate.setDate(nextDeliveryDate.getDate() + 14);
          break;
        case 'monthly':
          nextDeliveryDate.setMonth(nextDeliveryDate.getMonth() + 1);
          break;
        case 'quarterly':
          nextDeliveryDate.setMonth(nextDeliveryDate.getMonth() + 3);
          break;
        default:
          nextDeliveryDate.setMonth(nextDeliveryDate.getMonth() + 1);
      }
      
      // Create the next order for the subscription
      const nextOrder = new Order({
        orderItems: order.orderItems,
        user: order.user,
        shippingAddress: order.shippingAddress,
        paymentMethod: order.paymentMethod,
        itemsPrice: order.itemsPrice,
        taxPrice: order.taxPrice,
        shippingPrice: order.shippingPrice,
        totalPrice: order.totalPrice,
        isSubscription: true,
        subscriptionFrequency: order.subscriptionFrequency,
        nextDeliveryDate: nextDeliveryDate,
        status: 'pending'
      });

      await nextOrder.save();
    }

    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id });
  res.json(orders);
});

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user', 'id name');
  res.json(orders);
});

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (order) {
    order.status = req.body.status || order.status;

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('Order not found');
  }
});

// @desc    Create quote response
// @route   POST /api/orders/:id/quote
// @access  Private/Admin
const createQuoteResponse = asyncHandler(async (req, res) => {
  const { quotedPrice, validUntil, notes } = req.body;
  const order = await Order.findById(req.params.id);

  if (order && order.quoteRequest) {
    order.quoteResponse = {
      quotedPrice,
      validUntil,
      notes,
      createdAt: Date.now(),
    };

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404);
    throw new Error('Order not found or not a quote request');
  }
});

module.exports = {
  addOrderItems,
  getOrderById,
  updateOrderToPaid,
  updateOrderToDelivered,
  getMyOrders,
  getOrders,
  updateOrderStatus,
  createQuoteResponse,
};
