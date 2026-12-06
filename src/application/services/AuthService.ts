import { ConflictError } from "@application/errors/ConflictError";
import { NotFoundError } from "@application/errors/NotFoundError";
import { UnauthorizedError } from "@application/errors/UnauthorizedError";
import { LoginInput, RegisterInput } from "@application/services/dtos/inputs/AuthInput";
import { AccessTokenPayload } from "@application/services/dtos/outputs/AccessTokenPayload";
import { UserDto } from "@application/services/dtos/outputs/UserDto";
import { getJwtSecret } from "@application/services/jwtSecret";
import { User } from "@domain/User";
import { sign, verify } from "hono/jwt";
import { Repository } from "typeorm";

const ACCESS_TOKEN_DURATION_IN_SECONDS = 15*60;
const JWT_ALGORITHM = "HS256";

export class AuthService {
    private readonly userRepo: Repository<User>;

    constructor(userRepo: Repository<User>) {
        this.userRepo = userRepo;
    }

    async register(input: RegisterInput): Promise<UserDto> {
        const existing: User | null = await this.userRepo.findOne({
            where: [{email: input.email}, {nickname: input.nickname}],
        });

        if (existing) {
            throw new ConflictError("User email or nickname already exists");
        }

        const user: User = await this.userRepo.save(await User.register(
            input.email,
            input.nickname,
            input.password,
            "contributor",
        ));

        return new UserDto(user);
    }

    private signAccessToken(user: User): Promise<string> {
        const now: number = Math.floor(Date.now() / 1000);
        const payload: AccessTokenPayload = {
            sub: user.id,
            role: user.role,
        };

        return sign(
            {...payload, iat: now, exp: now + ACCESS_TOKEN_DURATION_IN_SECONDS},
            getJwtSecret(),
            JWT_ALGORITHM,
        );
    }

    async login(input: LoginInput): Promise<string> {
        const existing: User | null = await this.userRepo.findOneBy({email: input.email});

        if (!existing || !(await existing.verifyPassword(input.password))) {
            throw new UnauthorizedError("Invalid email or password");
        }
        return this.signAccessToken(existing);
    }

    async verifyAccessToken(accessToken: string): Promise<AccessTokenPayload> {
        try {
            const payload = await verify(accessToken, getJwtSecret(), JWT_ALGORITHM);
            return payload as AccessTokenPayload;
        } catch {
            throw new UnauthorizedError("Invalid or expired token")
        }
    }

    async getCurrentUser(userId: string): Promise<UserDto> {
        const existing: User | null = await this.userRepo.findOneBy({id: userId});

        if (!existing) {
            throw new NotFoundError("User not found");
        }

        return new UserDto(existing);
    }
}