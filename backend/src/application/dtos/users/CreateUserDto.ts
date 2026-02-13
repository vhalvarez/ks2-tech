import { z } from "zod";

export const CreateUserDto = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  isActive: z.boolean().optional()
});

export type CreateUserInput = z.infer<typeof CreateUserDto>;
