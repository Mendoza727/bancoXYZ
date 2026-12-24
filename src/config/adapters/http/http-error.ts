

export class HttpError extends Error {
    // si no hay status la peticion nunca recibio una respuesta (sin internet o timeout)
    readonly status?: number;

    constructor(message: string, status?: number) {
        super(message);
        this.name = 'HttpError';
        this.status = status;
    }
}