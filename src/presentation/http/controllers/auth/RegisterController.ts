import { ConflictError } from "@application/errors/ConflictError";
import { AuthService } from "@application/services/AuthService";
import { RegisterInput } from "@application/services/dtos/inputs/AuthInput";
import { UserDto } from "@application/services/dtos/outputs/UserDto";
import { successResponse } from "@presentation/http/response";
import { registerSchema } from "@presentation/http/schemas/registerSchema";
import { validate } from "@presentation/http/validate";
import { Context } from "hono";
import { HTTPException } from "hono/http-exception";

export class RegisterController {
    private readonly authService: AuthService;

    constructor(authService: AuthService) {
        this.authService = authService;
    }

    async handle(c: Context): Promise<Response> {
        let body: unknown;
        try {body = await c.req.json();} catch {body = undefined;}
        try {
            const input: RegisterInput = validate(registerSchema, body);
            const user: UserDto = await this.authService.register(input);
            const response = successResponse(user, "User registered");

            return c.json(response, 201);
        } catch (error) {
            if (error instanceof ConflictError) {
                throw new HTTPException(409, {message: error.message});
            }
            throw error;
        }
    }
}