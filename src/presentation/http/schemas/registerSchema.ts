import z from "zod";

export const registerSchema = z.object({
    email: z.email(),
    password: z.string().trim().min(8),
    nickname: z.string().trim().min(3).max(30),
});