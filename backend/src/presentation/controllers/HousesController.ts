import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import type { ListHouses } from "../../application/use-cases/houses/ListHouses.js";
import type { CreateHouse } from "../../application/use-cases/houses/CreateHouse.js";
import type { GetHouse } from "../../application/use-cases/houses/GetHouse.js";
import type { UpdateHouse } from "../../application/use-cases/houses/UpdateHouse.js";
import type { DeleteHouse } from "../../application/use-cases/houses/DeleteHouse.js";

export class HousesController {
  constructor(
    private readonly listHouses: ListHouses,
    private readonly createHouse: CreateHouse,
    private readonly getHouse: GetHouse,
    private readonly updateHouse: UpdateHouse,
    private readonly deleteHouse: DeleteHouse
  ) {}

  list = asyncHandler(async (req: Request, res: Response) => {
    const status = req.query.status as "available" | "sold" | undefined;
    const houses = await this.listHouses.execute(status);
    res.status(200).json(houses);
  });

  create = asyncHandler(async (req: Request, res: Response) => {
    const house = await this.createHouse.execute(req.body);
    res.status(201).json(house);
  });

  get = asyncHandler(async (req: Request, res: Response) => {
    const house = await this.getHouse.execute(req.params.id);
    res.status(200).json(house);
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const house = await this.updateHouse.execute(req.params.id, req.body);
    res.status(200).json(house);
  });

  delete = asyncHandler(async (req: Request, res: Response) => {
    const result = await this.deleteHouse.execute(req.params.id);
    res.status(200).json(result);
  });
}
