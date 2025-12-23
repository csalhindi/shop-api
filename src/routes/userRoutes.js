const express = require('express');
const { registerUser, authUser, getUserProfile } = require('../controllers/userController');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');

// ربط المسار بالدالة المناسبة في المتحكم
router.post('/', registerUser);

/**
 * @swagger
 * /api/users/login:
 *   post:
 *     summary: تسجيل دخول
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: نجاح
 */
router.post('/login', authUser); 
router.get('/profile', protect, getUserProfile); // مسار محمي

module.exports = router;