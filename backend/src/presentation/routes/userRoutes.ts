import { Router } from "express";
import { UsersController } from "../controllers/UsersController.js";
import { Container } from "../../infrastructure/di/Container.js";
import { validateDto } from "../middlewares/validateDto.js";
import { CreateUserDto } from "../../application/dtos/users/CreateUserDto.js";
import { UpdateUserDto } from "../../application/dtos/users/UpdateUserDto.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

const controller = new UsersController(
  Container.getListUsers(),
  Container.getCreateUser(),
  Container.getUpdateUser(),
  Container.getDeleteUser()
);

router.use(authMiddleware);
router.get("/", controller.list);
router.post("/", validateDto(CreateUserDto), controller.create);
router.put("/:id", validateDto(UpdateUserDto), controller.update);
router.delete("/:id", controller.delete);

export { router as userRoutes };
