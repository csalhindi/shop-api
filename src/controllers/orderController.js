const Order = require('../models/orderModel');

// @desc    إنشاء طلب جديد
// @route   POST /api/orders
const addOrderItems = async (req, res) => {
    const { orderItems, shippingAddress, totalPrice } = req.body;

    if (orderItems && orderItems.length === 0) {
        res.status(400).json({ message: 'No order items' });
        return;
    } else {
        const order = new Order({
            user: req.user._id, // نأخذ ID المستخدم من التوكن (الحارس protect قام بإضافته للطلب)
            orderItems,
            shippingAddress,
            totalPrice
        });

        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    }
};

module.exports = { addOrderItems };