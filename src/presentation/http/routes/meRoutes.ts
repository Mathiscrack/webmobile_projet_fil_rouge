import { AuthService } from "@application/services/AuthService";
import { User } from "@domain/User";
import { dataSource } from "@persistence/mariadb/dataSource";
import { GetCurrentUserController } from "@presentation/http/controllers/me/GetCurrentUserController";
import { authenticateMiddleware } from "@presentation/http/middlewares/authenticateMiddleware";
import { Hono } from "hono";
import { Repository } from "typeorm";

const userRepo: Repository<User> = dataSource.getRepository(User);
const authService: AuthService = new AuthService(userRepo);

const getCurrentUser = new GetCurrentUserController(authService);

export const meRoutes = new Hono();

meRoutes.use(authenticateMiddleware);
meRoutes.get("/", (c) => getCurrentUser.handle(c));