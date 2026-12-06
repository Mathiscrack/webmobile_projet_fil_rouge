import z from "zod";

export const placeIdParamSchema = z.object({
    id: z.uuid(),
});