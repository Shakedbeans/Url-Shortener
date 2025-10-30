import { Sequelize, Options } from 'sequelize';

// Define interface for database configuration
interface DatabaseConfig {
  database: string;
  username: string;
  password: string;
  host: string;
  dialect: 'mysql' | 'postgres' | 'sqlite' | 'mariadb' | 'mssql';
}

// Get database configuration from environment variables
const dbConfig: DatabaseConfig = {
  database: process.env.DATABASE_NAME || 'url_shortener',
  username: process.env.DATABASE_USER || 'root',
  password: process.env.DATABASE_PASSWORD || '',
  host: process.env.DATABASE_HOST || 'localhost',
  dialect: 'mysql'
};

// Sequelize options
const sequelizeOptions: Options = {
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
const sequelize: Sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  sequelizeOptions
);

// Connection test function
export const testConnection = async (): Promise<boolean> => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');
    return true;
  } catch (error) {
    console.error('❌ Unable to connect to the database:');
    
    if (error instanceof Error) {
      console.error('Error name:', error.name);
      console.error('Error message:', error.message);
    } else {
      console.error('Unknown error:', error);
    }
    
    return false;
  }
};

// Sync database function (optional)
export const syncDatabase = async (force: boolean = false): Promise<void> => {
  try {
    await sequelize.sync({ force });
    console.log('✅ Database synchronized successfully.');
  } catch (error) {
    console.error('❌ Database synchronization failed:');
    
    if (error instanceof Error) {
      console.error('Error name:', error.name);
      console.error('Error message:', error.message);
    }
    
    throw error;
  }
};

export default sequelize;