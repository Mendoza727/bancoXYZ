import { AxiosAdapter } from "../adapters/http/axios.adapter";
import type { HttpAdapter } from "../adapters/http/http.adapter";

const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrl) {
  throw new Error("Falta EXPO_PUBLIC_API_URL. Defínela en .env.local (mira .env.example)");
}

export const http: HttpAdapter = new AxiosAdapter(apiUrl);