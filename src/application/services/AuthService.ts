import { ConflictError } from "@application/errors/ConflictError";
import { RegisterInput } from "@application/services/dtos/inputs/AuthInput";
import { UserDto } from "@application/services/dtos/outputs/UserDto";
import { User } from "@domain/User";
import { Repository } from "typeorm";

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
}