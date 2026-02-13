import { HouseModel } from "./HouseModel.js";
import { UserModel } from "./UserModel.js";

UserModel.hasMany(HouseModel, { foreignKey: "sellerId", as: "houses" });
HouseModel.belongsTo(UserModel, { foreignKey: "sellerId", as: "seller" });

export { UserModel, HouseModel };
