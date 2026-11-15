const Coupon = require('../models/Coupon');

// @desc    Validate and apply coupon code
// @route   POST /api/coupons/validate
// @access  Public
const validateCoupon = async (req, res, next) => {
  try {
    const { code, amount = 0 } = req.body;

    if (!code) {
      return res.status(400).json({ success: false, message: 'Coupon code is required' });
    }

    const cleanCode = code.trim().toUpperCase();
    const coupon = await Coupon.findOne({ code: cleanCode, isActive: true });

    if (!coupon) {
      return res.status(404).json({ success: false, message: 'Invalid or expired coupon code' });
    }

    const now = new Date();
    if (coupon.validFrom && now < coupon.validFrom) {
      return res.status(400).json({ success: false, message: 'Coupon is not yet active' });
    }

    if (coupon.validUntil && now > coupon.validUntil) {
      return res.status(400).json({ success: false, message: 'Coupon code has expired' });
    }

    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      return res.status(400).json({ success: false, message: 'Coupon usage limit has been reached' });
    }

    if (coupon.minBookingAmount && amount < coupon.minBookingAmount) {
      return res.status(400).json({
        success: false,
        message: `Minimum booking fare of $${coupon.minBookingAmount} required for this coupon`,
      });
    }

    let discount = Math.round((amount * coupon.discountPercentage) / 100);
    if (coupon.maxDiscountAmount && discount > coupon.maxDiscountAmount) {
      discount = coupon.maxDiscountAmount;
    }

    res.status(200).json({
      success: true,
      message: `Coupon applied: ${coupon.discountPercentage}% discount`,
      data: {
        code: coupon.code,
        discountPercentage: coupon.discountPercentage,
        discountAmount: discount,
        finalAmount: Math.max(0, amount - discount),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get active promotional coupons
// @route   GET /api/coupons
// @access  Public
const getCoupons = async (req, res, next) => {
  try {
    const coupons = await Coupon.find({
      isActive: true,
      validUntil: { $gte: new Date() },
    }).select('-usedCount -usageLimit');

    res.status(200).json({
      success: true,
      data: coupons,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  validateCoupon,
  getCoupons,
};
