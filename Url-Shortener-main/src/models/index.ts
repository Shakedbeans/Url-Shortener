import sequelize from '../config/database';
import Url from './Url';
import User from './User';

// Initialize models - call the correct method name
Url.initialize(sequelize);
User.initialize(sequelize);

// Define associations
User.hasMany(Url, { foreignKey: 'userId' });
Url.belongsTo(User, { foreignKey: 'userId' });

export { sequelize, Url, User };