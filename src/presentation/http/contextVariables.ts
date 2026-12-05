import { AccessTokenPayload } from "@application/services/dtos/outputs/AccessTokenPayload";

declare module "hono" {
    interface ContextVariableMap {
        user: AccessTokenPayload;
    }
}