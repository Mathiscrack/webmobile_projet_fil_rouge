import { AuthService } from "@application/services/AuthService";
import { User } from "@domain/User";
import { dataSource } from "@persistence/mariadb/dataSource";
import { LoginController } from "@presentation/http/controllers/auth/LoginController";
import { RegisterController } from "@presentation/http/controllers/auth/RegisterController";
import { Hono } from "hono";
import { Repository } from "typeorm";

const userRepo: Repository<User> = dataSource.getRepository(User);
const authService: AuthService = new AuthService(userRepo);

const registerUser = new RegisterController(authService);
const loginUser = new LoginController(authService);

export const authRoutes = new Hono();

authRoutes.post("/register", (c) => registerUser.handle(c));
authRoutes.post("/login", (c) => loginUser.handle(c));