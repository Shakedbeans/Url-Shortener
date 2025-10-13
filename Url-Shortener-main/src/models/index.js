import sequelize from '../config/database.js';
import Url from './Url.js';
import User from './User.js';

Url.init(sequelize);
User.init(sequelize);

User.hasMany(Url, { foreignKey: 'userId' });
Url.belongsTo(User, { foreignKey: 'userId' });

export { sequelize, Url, User };