const User = require('../models/userModel');
const jwt = require('jsonwebtoken');

// دالة لإنشاء الـ Token (سنحتاجها لاحقاً)
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const user = await User.create({ name, email, password });

    if (user) {
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id), // نرسل التوكن للمستخدم فور تسجيله
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

// @desc    تسجيل دخول المستخدم والحصول على Token
// @route   POST /api/users/login
const authUser = async (req, res) => {
    const { email, password } = req.body;

    // 1. البحث عن المستخدم بالبريد الإلكتروني
    const user = await User.findOne({ email });

    // 2. التحقق من وجود المستخدم وصحة كلمة المرور
    if (user && (await user.matchPassword(password))) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: user.isAdmin,
            token: generateToken(user._id), // إرسال توكن جديد
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};

// @desc    جلب بيانات المستخدم الحالي
// @route   GET /api/users/profile
const getUserProfile = async (req, res) => {
    // req.user يأتي من الـ Middleware (الحارس)
    const user = await User.findById(req.user._id);

    if (user) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
};


// لا تنسَ إضافة authUser للتصدير في الأسفل
module.exports = { registerUser, authUser, getUserProfile };

