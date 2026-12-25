import { useEffect, useState } from 'react';
import { biometrics } from '@/config/biometrics/biometrics';

export function useBiometricsAvailable(): boolean {
    const [isAvailable, setIsAvailable] = useState(false);

    useEffect(() => {
        // si no se puede consultar, simplemente no ofrecemos la opción
        biometrics.isAvailable().then(setIsAvailable, () => setIsAvailable(false));
    }, []);

    return isAvailable;
}
