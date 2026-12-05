import { UnauthorizedError } from "@application/errors/UnauthorizedError";
import { AuthService } from "@application/services/AuthService";
import { User } from "@domain/User";
import { dataSource } from "@persistence/mariadb/dataSource";
import { createMiddleware } from "hono/factory";
import { HTTPException } from "hono/http-exception";
import { Repository } from "typeorm";

const BEARER_PREFIX = "Bearer ";

const userRepo: Repository<User> = dataSource.getRepository(User);
const authService: AuthService = new AuthService(userRepo);

export const authenticateMiddleware = createMiddleware(async (c, next) => {
    const authorization: string | undefined = c.req.header("Authorization");

    if (!authorization || !authorization.startsWith(BEARER_PREFIX)) {
        throw new HTTPException(401, {message: "Missing or invalid authorization header"});
    }

    const accessToken = authorization.slice(BEARER_PREFIX.length);

    try {
        const payload = await authService.verifyAccessToken(accessToken);
        c.set("user", payload);
    } catch (error) {
        if (error instanceof UnauthorizedError) {
            throw new HTTPException(401, {message: error.message});
        }
        throw error;
    }
    
    await next();
})