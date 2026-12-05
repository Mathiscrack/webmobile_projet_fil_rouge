import { UserRole } from "@domain/User";

export type AccessTokenPayload = {
    sub: string;
    role: UserRole;
};