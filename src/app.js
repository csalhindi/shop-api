const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db'); // استيراد ملف الاتصال
const productRoutes = require('./routes/productRoutes'); // 1. استيراد المسارات
const userRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');


dotenv.config();

// الاتصال بقاعدة البيانات
connectDB();

const app = express();
app.use(express.json());
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);
app.use('/api/orders', orderRoutes);

app.get('/', (req, res) => {
    res.send('API is running and DB is connected!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});




const swaggerOptions = {
    swaggerDefinition: {
        openapi: '3.0.0',
        info: {
            title: 'My E-commerce API',
            version: '1.0.0',
            description: 'API documentation for my training project',
        },
        servers: [{ url: 'http://localhost:5000' }],
    },
    apis: ['./src/routes/*.js'], // سيبحث عن التوثيق داخل ملفات المسارات
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));