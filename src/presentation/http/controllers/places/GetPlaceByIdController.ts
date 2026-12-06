import { NotFoundError } from "@application/errors/NotFoundError";
import { PlaceService } from "@application/services/PlaceService";
import { successResponse } from "@presentation/http/response";
import { placeIdParamSchema } from "@presentation/http/schemas/placeIdParamSchema";
import { validate } from "@presentation/http/validate";
import { Context } from "hono";
import { HTTPException } from "hono/http-exception";

export class GetPlaceByIdController {
    private readonly placeService: PlaceService;

    constructor(placeService: PlaceService) {
        this.placeService = placeService;
    }

    async handle(c: Context): Promise<Response> {
        const {id} = validate(placeIdParamSchema, c.req.param());

        try {
            const place = await this.placeService.getById(id);
            const response = successResponse(place, "Category retrieved");

            return c.json(response);
        } catch (error) {
            if (error instanceof NotFoundError) {
                throw new HTTPException(404, {message: error.message});  
            }
            throw error;
        }
    }
}