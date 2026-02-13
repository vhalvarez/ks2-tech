import { z } from "zod";

export const UpdateHouseDto = z.object({
  address: z.string().min(3).optional(),
  price: z.number().positive().optional(),
  status: z.enum(["available", "sold"]).optional(),
  sellerId: z.string().uuid().optional()
});

export type UpdateHouseInput = z.infer<typeof UpdateHouseDto>;
