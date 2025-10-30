"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
class Url extends sequelize_1.Model {
    static initialize(sequelize) {
        this.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            originalUrl: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: false
            },
            shortCode: {
                type: sequelize_1.DataTypes.STRING(10),
                allowNull: false,
                unique: true
            },
            clicks: {
                type: sequelize_1.DataTypes.INTEGER,
                defaultValue: 0
            },
            userId: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true
            }
        }, {
            sequelize,
            modelName: 'Url',
            tableName: 'urls'
        });
    }
}
exports.default = Url;
