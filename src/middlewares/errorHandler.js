const logger = require('../utils/logger');

class ErrorHandler extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
}

const errorHandler = (error, req, res, next) => {
    logger.error(err.stack);
    error.statusCode = error.statusCode || 500;
    error.message = error.message || 'Internal Server Error';

    // Handling wrong mongodb id error
    if (error.name === 'CastError') {
        const message = `Resource not found. Invalid: ${error.path}`;
        error = new ErrorHandler(message, 400);
    }

    // Handling duplicate key error
    if (error.code === 11000) {
        const message = `Duplicate ${Object.keys(error.keyValue)} Entered`;
        error = new ErrorHandler(message, 400);
    }

    // JWT wrong error
    if (error.name === 'JsonWebTokenError') {
        const message = `Json Web Token is invalid, Try again `;
        error = new ErrorHandler(message, 400);
    }

    // JWT expired error
    if (error.name === 'TokenExpiredError') {
        const message = `Json Web Token is expired, Try again `;
        error = new ErrorHandler(message, 400);
    }

    res.status(error.statusCode).json({
        success: false,
        message: error.message,
    });
};

module.exports = { ErrorHandler, errorHandler };
