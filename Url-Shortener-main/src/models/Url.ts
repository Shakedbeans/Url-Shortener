import { Model, DataTypes, Sequelize } from 'sequelize';

class Url extends Model {
  public id!: number;
  public originalUrl!: string;
  public shortCode!: string;
  public clicks!: number;
  public userId!: number;

  static initialize(sequelize: Sequelize) {
    this.init({
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      originalUrl: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      shortCode: {
        type: DataTypes.STRING(10),
        allowNull: false,
        unique: true
      },
      clicks: {
        type: DataTypes.INTEGER,
        defaultValue: 0
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: true
      }
    }, {
      sequelize,
      modelName: 'Url',
      tableName: 'urls'
    });
  }
}

export default Url;