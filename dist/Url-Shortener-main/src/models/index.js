import sequelize from '../config/database.js';
import Url from './Url.js';
import User from './User.js';
// Initialize models
Url.initialize(sequelize);
User.initialize(sequelize);
// Define associations
User.hasMany(Url, { foreignKey: 'userId' });
Url.belongsTo(User, { foreignKey: 'userId' });
export { sequelize, Url, User };
