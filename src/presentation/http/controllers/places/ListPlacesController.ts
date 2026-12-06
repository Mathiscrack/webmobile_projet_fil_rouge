import { PlaceService } from "@application/services/PlaceService";
import { successResponse } from "@presentation/http/response";
import { Context } from "hono";

export class ListPlacesController {
    private readonly placeService: PlaceService;

    constructor(placeService: PlaceService) {
        this.placeService = placeService;
    }

    async handle(c: Context): Promise<Response> {
        const places = await this.placeService.list();
        const response = successResponse(places, "Places retrieved");

        return c.json(response);
    }
}