const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const protect = async (req, res, next) => {
    let token;

    // التأكد من وجود التوكن في الـ Header وأنه يبدأ بكلمة Bearer
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // استخراج التوكن الفعلي (بعد كلمة Bearer)
            token = req.headers.authorization.split(' ')[1];

            // فك تشفير التوكن
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // جلب بيانات المستخدم من القاعدة (بدون كلمة المرور) وإضافتها للطلب
            req.user = await User.findById(decoded.id).select('-password');

            next(); // السماح بالانتقال للخطوة التالية (الـ Controller)
        } catch (error) {
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

// حارس إضافي للتأكد من أن المستخدم مسؤول (Admin)
const admin = (req, res, next) => {
    if (req.user && req.user.isAdmin) {
        next(); // السماح بالمرور
    } else {
        res.status(401).json({ message: 'Not authorized as an admin' });
    }
};

module.exports = { protect, admin };
