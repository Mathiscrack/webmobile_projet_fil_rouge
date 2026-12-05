import { UnauthorizedError } from "@application/errors/UnauthorizedError";
import { AuthService } from "@application/services/AuthService";
import { LoginInput } from "@application/services/dtos/inputs/AuthInput";
import { successResponse } from "@presentation/http/response";
import { loginSchema } from "@presentation/http/schemas/loginSchema";
import { validate } from "@presentation/http/validate";
import { Context } from "hono";
import { HTTPException } from "hono/http-exception";

export class LoginController {
    private readonly authService: AuthService;

    constructor(authService: AuthService) {
        this.authService = authService;
    }

    async handle(c: Context): Promise<Response> {
        let body: unknown;
        try {body = await c.req.json();} catch {body = undefined;}
        try {
            const input: LoginInput = validate(loginSchema, body);
            const accessToken: string = await this.authService.login(input);
            const response = successResponse({accessToken}, "Logged in succesfully");

            return c.json(response, 200)
        } catch (error) {
            if (error instanceof UnauthorizedError) {
                throw new HTTPException(401, {message: error.message});
            }
            throw error;
        }
    }
}