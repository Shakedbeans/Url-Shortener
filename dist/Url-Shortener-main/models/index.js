"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = exports.Url = exports.sequelize = void 0;
const database_1 = __importDefault(require("../config/database"));
exports.sequelize = database_1.default;
const Url_1 = __importDefault(require("./Url"));
exports.Url = Url_1.default;
const User_1 = __importDefault(require("./User"));
exports.User = User_1.default;
// Initialize models - call the correct method name
Url_1.default.initialize(database_1.default);
User_1.default.initialize(database_1.default);
// Define associations
User_1.default.hasMany(Url_1.default, { foreignKey: 'userId' });
Url_1.default.belongsTo(User_1.default, { foreignKey: 'userId' });
