import { DataTypes, Model, type InferAttributes, type InferCreationAttributes } from "sequelize";
import { sequelize } from "../../config/database.js";

export class HouseModel extends Model<InferAttributes<HouseModel>, InferCreationAttributes<HouseModel>> {
  declare id: string;
  declare address: string;
  declare price: number;
  declare status: "available" | "sold";
  declare sellerId: string;
  declare createdAt: Date;
  declare updatedAt: Date;
}

HouseModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false
    },
    price: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM("available", "sold"),
      allowNull: false,
      defaultValue: "available"
    },
    sellerId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false
    }
  },
  {
    sequelize,
    tableName: "houses",
    timestamps: true
  }
);
