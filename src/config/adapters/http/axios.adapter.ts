import axios, { type AxiosInstance } from "axios";
import type { HttpAdapter, HttpRequestOptions } from "@/config/adapters/http/http.adapter";
import { HttpError } from "@/config/adapters/http/http-error";

type GetToken = () => Promise<string | null> | string | null;

function toHttpError(error: unknown): Error {
  // un error que no es de axios es un bug de nosotros: no lo disfrazamos
  if (!axios.isAxiosError<{ message?: string }>(error)) {
    return error instanceof Error
      ? error
      : new Error("Error desconocido por favor intentalo mas tarde");
  }

  // si el servidor no responde
  if (!error.response) {
    return new HttpError(
      "Ha ocurrido un error al intentar conectarnos al servicio",
    );
  }
  // el servidor responde con un error
  const { data, status } = error.response;
  return new HttpError(data?.message ?? "Ocurrió un error, por favor intenta de nuevo", status);
}

export class AxiosAdapter implements HttpAdapter {
  private readonly client: AxiosInstance;

  constructor(baseUrl: string, getToken: GetToken) {
    this.client = axios.create({
      baseURL: baseUrl,
      timeout: 10_000,
    });

    this.client.interceptors.request.use(async (config) => {
      const token = await getToken();
      
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    });

    // Interceptor para manejar las respuestas y errores HTTP
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        throw toHttpError(error);
      },
    );
  }

  async get<T>(url: string): Promise<T> {
    const { data } = await this.client.get<T>(url);

    return data;
  }

  async post<T>(
    url: string,
    data?: unknown,
    options?: HttpRequestOptions,
  ): Promise<T> {
    const response = await this.client.post<T>(url, data, options);

    return response.data;
  }
}
