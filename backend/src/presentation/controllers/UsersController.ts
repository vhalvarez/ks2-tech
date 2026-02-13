import type { Request, Response } from "express";
import { asyncHandler } from "../../utils/asyncHandler.js";
import type { ListUsers } from "../../application/use-cases/users/ListUsers.js";
import type { CreateUser } from "../../application/use-cases/users/CreateUser.js";
import type { UpdateUser } from "../../application/use-cases/users/UpdateUser.js";
import type { DeleteUser } from "../../application/use-cases/users/DeleteUser.js";

export class UsersController {
  constructor(
    private readonly listUsers: ListUsers,
    private readonly createUser: CreateUser,
    private readonly updateUser: UpdateUser,
    private readonly deleteUser: DeleteUser
  ) {}

  list = asyncHandler(async (_req: Request, res: Response) => {
    const users = await this.listUsers.execute();
    res.status(200).json(users);
  });

  create = asyncHandler(async (req: Request, res: Response) => {
    const user = await this.createUser.execute(req.body);
    res.status(201).json(user);
  });

  update = asyncHandler(async (req: Request, res: Response) => {
    const user = await this.updateUser.execute(req.params.id, req.body);
    res.status(200).json(user);
  });

  delete = asyncHandler(async (req: Request, res: Response) => {
    const currentUserId = req.user?.sub;
    const result = await this.deleteUser.execute(req.params.id, currentUserId);
    res.status(200).json(result);
  });
}
