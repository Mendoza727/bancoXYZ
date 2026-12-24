export interface HttpRequestOptions {
    headers?: Record<string, string>;
}

export interface HttpAdapter {
    get<T>(url: string): Promise<T>;

    post<T>(
        url: string,
        data?: unknown,
        options?: HttpRequestOptions
    ): Promise<T>;
};