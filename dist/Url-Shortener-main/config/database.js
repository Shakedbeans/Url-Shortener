"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.syncDatabase = exports.testConnection = void 0;
const sequelize_1 = require("sequelize");
// Get database configuration from environment variables
const dbConfig = {
    database: process.env.DATABASE_NAME || 'url_shortener',
    username: process.env.DATABASE_USER || 'root',
    password: process.env.DATABASE_PASSWORD || '',
    host: process.env.DATABASE_HOST || 'localhost',
    dialect: 'mysql'
};
// Sequelize options
const sequelizeOptions = {
    host: dbConfig.host,
    dialect: dbConfig.dialect,
    pool: {
        max: 10,
        min: 0,
        acquire: 30000,
        idle: 10000
    },
    logging: process.env.NODE_ENV === 'development' ? console.log : false
};
// Create Sequelize instance
const sequelize = new sequelize_1.Sequelize(dbConfig.database, dbConfig.username, dbConfig.password, sequelizeOptions);
// Connection test function
const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Database connection established successfully.');
        return true;
    }
    catch (error) {
        console.error('❌ Unable to connect to the database:');
        if (error instanceof Error) {
            console.error('Error name:', error.name);
            console.error('Error message:', error.message);
        }
        else {
            console.error('Unknown error:', error);
        }
        return false;
    }
};
exports.testConnection = testConnection;
// Sync database function (optional)
const syncDatabase = async (force = false) => {
    try {
        await sequelize.sync({ force });
        console.log('✅ Database synchronized successfully.');
    }
    catch (error) {
        console.error('❌ Database synchronization failed:');
        if (error instanceof Error) {
            console.error('Error name:', error.name);
            console.error('Error message:', error.message);
        }
        throw error;
    }
};
exports.syncDatabase = syncDatabase;
exports.default = sequelize;
