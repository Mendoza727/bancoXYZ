import type { BiometricsAdapter } from '@/config/adapters/biometrics/biometrics.adapter';
import { LocalAuthenticationAdapter } from '@/config/adapters/biometrics/local-authentication.adapter';

export const biometrics: BiometricsAdapter = new LocalAuthenticationAdapter();
