const express = require('express');

const router = express.Router();

router.get('/', async (req, res) => {

    res.status(200).json({
        status: 'UP',
        timestamp: new Date()
    });
});

module.exports = router;