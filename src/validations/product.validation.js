const { body, param } = require('express-validator');

const validateCreateProduct = [
    body('name')
        .trim()
        .notEmpty().withMessage('Product name is required')
        .escape()
        .isLength({ min: 3 }).withMessage('Product name must be at least 3 characters'),
    body('description')
        .trim()
        .notEmpty().withMessage('Description is required')
        .escape()
        .isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
    body('price')
        .notEmpty().withMessage('Price is required')
        .isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
    body('quantity')
        .notEmpty().withMessage('Quantity is required')
        .isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
    body('category')
        .trim()
        .notEmpty().withMessage('Category is required')
        .escape(),
];

const validateUpdateProduct = [
    body('name')
        .optional()
        .trim()
        .escape()
        .isLength({ min: 3 }).withMessage('Product name must be at least 3 characters'),
    body('description')
        .optional()
        .trim()
        .escape()
        .isLength({ min: 10 }).withMessage('Description must be at least 10 characters'),
    body('price')
        .optional()
        .isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
    body('quantity')
        .optional()
        .isInt({ min: 0 }).withMessage('Quantity must be a non-negative integer'),
    body('category')
        .optional()
        .trim()
        .escape(),
];

const validateProductId = [
    param('id')
        .notEmpty().withMessage('Product ID is required')
        .isInt().withMessage('Product ID must be an integer'),
];


module.exports = {
    validateCreateProduct,
    validateUpdateProduct,
    validateProductId,
};
