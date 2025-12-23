const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const { createProduct, deleteProduct, getProducts } = require('../controllers/productController');

/**
 *  @swagger
 *  /api/products:
 *    get:
 *      summary: جلب جميع المنتجات
 *      tags: [Products]
 *      responses:
 *        200:
 *          description: نجاح
 *          content:
 *            application/json:
 *              schema:
 *                type: array
 *                items:
 *                  type: object
 */
router.get('/', getProducts);

// فقط المسؤول يمكنه إضافة منتج (لاحظ استخدام حارسين معاً)
router.post('/', protect, admin, createProduct);

// فقط المسؤول يمكنه حذف منتج
router.delete('/:id', protect, admin, deleteProduct);

module.exports = router;