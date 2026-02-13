import { z } from "zod";

export const UpdateUserDto = z.object({
  name: z.string().min(2).optional(),
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
  isActive: z.boolean().optional()
});

export type UpdateUserInput = z.infer<typeof UpdateUserDto>;
