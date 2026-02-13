import type { HouseRepository } from "../../domain/repositories/HouseRepository.js";
import type { UserRepository } from "../../domain/repositories/UserRepository.js";
import { SequelizeHouseRepository } from "../repositories/SequelizeHouseRepository.js";
import { SequelizeUserRepository } from "../repositories/SequelizeUserRepository.js";
import { ListHouses } from "../../application/use-cases/houses/ListHouses.js";
import { CreateHouse } from "../../application/use-cases/houses/CreateHouse.js";
import { GetHouse } from "../../application/use-cases/houses/GetHouse.js";
import { UpdateHouse } from "../../application/use-cases/houses/UpdateHouse.js";
import { DeleteHouse } from "../../application/use-cases/houses/DeleteHouse.js";
import { ListUsers } from "../../application/use-cases/users/ListUsers.js";
import { CreateUser } from "../../application/use-cases/users/CreateUser.js";
import { UpdateUser } from "../../application/use-cases/users/UpdateUser.js";
import { DeleteUser } from "../../application/use-cases/users/DeleteUser.js";
import { RegisterUser } from "../../application/use-cases/auth/RegisterUser.js";
import { LoginUser } from "../../application/use-cases/auth/LoginUser.js";
import { GetDashboardStats } from "../../application/use-cases/dashboard/GetDashboardStats.js";

export class Container {
  private static houseRepository: HouseRepository;
  private static userRepository: UserRepository;

  static getHouseRepository(): HouseRepository {
    if (!this.houseRepository) {
      this.houseRepository = new SequelizeHouseRepository();
    }
    return this.houseRepository;
  }

  static getUserRepository(): UserRepository {
    if (!this.userRepository) {
      this.userRepository = new SequelizeUserRepository();
    }
    return this.userRepository;
  }

  static getListHouses(): ListHouses {
    return new ListHouses(this.getHouseRepository());
  }

  static getCreateHouse(): CreateHouse {
    return new CreateHouse(
      this.getHouseRepository(),
      this.getUserRepository()
    );
  }

  static getGetHouse(): GetHouse {
    return new GetHouse(this.getHouseRepository());
  }

  static getUpdateHouse(): UpdateHouse {
    return new UpdateHouse(this.getHouseRepository());
  }

  static getDeleteHouse(): DeleteHouse {
    return new DeleteHouse(this.getHouseRepository());
  }

  static getListUsers(): ListUsers {
    return new ListUsers(this.getUserRepository());
  }

  static getCreateUser(): CreateUser {
    return new CreateUser(this.getUserRepository());
  }

  static getUpdateUser(): UpdateUser {
    return new UpdateUser(this.getUserRepository());
  }

  static getDeleteUser(): DeleteUser {
    return new DeleteUser(this.getUserRepository());
  }

  static getRegisterUser(): RegisterUser {
    return new RegisterUser(this.getUserRepository());
  }

  static getLoginUser(): LoginUser {
    return new LoginUser(this.getUserRepository());
  }

  static getGetDashboardStats(): GetDashboardStats {
    return new GetDashboardStats(
      this.getHouseRepository(),
      this.getUserRepository()
    );
  }
}
