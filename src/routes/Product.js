import express from 'express';
import { getallProducts, createProduct, getProductById, updateProduct, deleteProduct } from '../controller/Productcontroller.js';

const router = express.Router();

router.get('/products', getallProducts);
router.post('/products', createProduct);
router.get('/products/:id', getProductById);
router.put('/products/:id', updateProduct);
router.delete('/products/:id', deleteProduct);

export default router;
