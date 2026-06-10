require('dotenv').config();

const app = require('./app');
const logger = require('./utils/logger');
const sequelize = require('./config/database');

const PORT = process.env.PORT || 3000;

async function startServer() {
    try {
        await sequelize.authenticate();
        logger.info('Database connected');

        await sequelize.sync();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        logger.error(error.message);
    }
}

startServer();
