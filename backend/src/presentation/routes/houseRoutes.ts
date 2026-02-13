import { Router } from "express";
import { HousesController } from "../controllers/HousesController.js";
import { Container } from "../../infrastructure/di/Container.js";
import { validateDto } from "../middlewares/validateDto.js";
import { CreateHouseDto } from "../../application/dtos/houses/CreateHouseDto.js";
import { UpdateHouseDto } from "../../application/dtos/houses/UpdateHouseDto.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = Router();

const controller = new HousesController(
  Container.getListHouses(),
  Container.getCreateHouse(),
  Container.getGetHouse(),
  Container.getUpdateHouse(),
  Container.getDeleteHouse()
);

router.use(authMiddleware);
router.get("/", controller.list);
router.post("/", validateDto(CreateHouseDto), controller.create);
router.get("/:id", controller.get);
router.put("/:id", validateDto(UpdateHouseDto), controller.update);
router.delete("/:id", controller.delete);

export { router as houseRoutes };
