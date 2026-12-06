import { NotFoundError } from "@application/errors/NotFoundError";
import { AuthService } from "@application/services/AuthService";
import { UserDto } from "@application/services/dtos/outputs/UserDto";
import { successResponse } from "@presentation/http/response";
import { Context } from "hono";
import { HTTPException } from "hono/http-exception";

export class GetCurrentUserController {
    private readonly authService: AuthService;

    constructor(authService: AuthService) {
        this.authService = authService;
    }

    async handle(c: Context): Promise<Response> {
        try {
            const currentUser: UserDto = await this.authService.getCurrentUser(c.get("user").sub);
            const response = successResponse(currentUser, "Current user found");

            return c.json(response, 200);
        } catch (error) {
            if (error instanceof NotFoundError) {
                throw new HTTPException(404, {message: error.message});
            }
            throw error;
        }
    }
}