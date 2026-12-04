import { User } from "@domain/User";

export class UserDto {
    readonly id: string;
    readonly email: string;
    readonly nickname: string;
    readonly role: string;

    constructor(user: User) {
        this.id = user.id;
        this.email = user.email;
        this.nickname = user.nickname;
        this.role = user.role;
    }
}