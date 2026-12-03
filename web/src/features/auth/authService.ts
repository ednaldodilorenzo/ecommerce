import { api } from "../../services/http/api";

export function startRegistration(email: string) {
    return api.post("/customer/v1/auth/start-signup", {
        email
    });
}