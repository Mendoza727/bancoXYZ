import { AxiosAdapter } from "@/config/adapters/http/axios.adapter";
import type { HttpAdapter } from "@/config/adapters/http/http.adapter";
import { storage, TOKEN_KEY } from "@/config/storage/storage";

const apiUrl = process.env.EXPO_PUBLIC_API_URL;

if (!apiUrl) {
  throw new Error("Falta EXPO_PUBLIC_API_URL. Defínela en .env.local (mira .env.example)");
}

export const http: HttpAdapter = new AxiosAdapter(apiUrl, () => storage.getItem(TOKEN_KEY));