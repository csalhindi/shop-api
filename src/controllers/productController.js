const Product = require('../models/productModel');

// @desc    جلب كل المنتجات
// @route   GET /api/products
const getProducts = async (req, res) => {
    const products = await Product.find({});
    res.json(products);
};

// @desc    جلب منتج واحد بواسطة ID
// @route   GET /api/products/:id
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Invalid ID format' });
    }
};

// @desc    حذف منتج
// @route   DELETE /api/products/:id
const deleteProduct = async (req, res) => {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (product) {
        res.json({ message: 'Product removed' });
    } else {
        res.status(404).json({ message: 'Product not found' });
    }
};

// @desc    إنشاء منتج جديد (للمسؤول فقط)
// @route   POST /api/products
const createProduct = async (req, res) => {
    try {
        const { name, description, price, countInStock, category } = req.body;

        const product = new Product({
            name,
            description,
            price,
            countInStock,
            category,
            // يمكننا ربط المنتج بالمسؤول الذي أضافه إذا أردنا:
            // user: req.user._id 
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(400).json({ message: 'Invalid product data' });
    }
};

// لا تنسَ تحديث التصدير ليشمل الدالة الجديدة
module.exports = { 
    getProducts, 
    getProductById, 
    deleteProduct, 
    createProduct
};

