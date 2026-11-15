const Payment = require('../models/Payment');
const Booking = require('../models/Booking');

// @desc    Initiate payment transaction
// @route   POST /api/payments/initiate
// @access  Private
const initiatePayment = async (req, res, next) => {
  try {
    const { bookingId, amount, paymentMethod = 'card' } = req.body;

    if (!bookingId || !amount) {
      return res.status(400).json({ success: false, message: 'Booking ID and amount are required' });
    }

    const booking = await Booking.findOne({ _id: bookingId, userId: req.user._id });
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    const transactionId = `TXN-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const payment = await Payment.create({
      bookingId,
      userId: req.user._id,
      amount,
      currency: 'USD',
      paymentMethod,
      transactionId,
      status: 'initiated',
      paymentGateway: 'goldenwing_sandbox',
    });

    res.status(201).json({
      success: true,
      data: {
        transactionId: payment.transactionId,
        paymentId: payment._id,
        amount: payment.amount,
        currency: payment.currency,
        status: payment.status,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Verify and finalize payment
// @route   POST /api/payments/verify
// @access  Private
const verifyPayment = async (req, res, next) => {
  try {
    const { transactionId, paymentMethod = 'card' } = req.body;

    if (!transactionId) {
      return res.status(400).json({ success: false, message: 'Transaction ID is required' });
    }

    const payment = await Payment.findOne({ transactionId });
    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment record not found' });
    }

    payment.status = 'paid';
    payment.paymentMethod = paymentMethod;
    payment.paidAt = new Date();
    payment.gatewayResponse = {
      verified: true,
      timestamp: new Date().toISOString(),
      authCode: `AUTH${Math.floor(100000 + Math.random() * 900000)}`,
    };

    await payment.save();

    // Confirm booking
    await Booking.findByIdAndUpdate(payment.bookingId, {
      status: 'confirmed',
    });

    res.status(200).json({
      success: true,
      message: 'Payment verified and booking confirmed successfully',
      data: payment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get payment receipt by transaction ID or booking ID
// @route   GET /api/payments/:id
// @access  Private
const getPaymentById = async (req, res, next) => {
  try {
    const payment = await Payment.findOne({
      $or: [{ _id: req.params.id }, { transactionId: req.params.id }, { bookingId: req.params.id }],
      userId: req.user._id,
    }).populate('bookingId');

    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment record not found' });
    }

    res.status(200).json({
      success: true,
      data: payment,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  initiatePayment,
  verifyPayment,
  getPaymentById,
};
