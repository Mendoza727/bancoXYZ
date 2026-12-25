export interface BiometricsAdapter {
    isAvailable(): Promise<boolean>;
    authenticate(message: string): Promise<boolean>;
}
