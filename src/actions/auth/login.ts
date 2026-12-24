import { http } from "@/config/api/http";
import { User } from "@/domain/entities/user";

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface Session {
    token: string;
    user: User;
}

export function login(credentials: LoginCredentials): Promise<Session> {
    return http.post<Session>(
        "/login",
        credentials
    );
}