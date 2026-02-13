import { z } from "zod";

export const CreateHouseDto = z.object({
  address: z.string().min(3),
  price: z.number().positive(),
  status: z.enum(["available", "sold"]).default("available"),
  sellerId: z.string().uuid()
});

export type CreateHouseInput = z.infer<typeof CreateHouseDto>;
