import { http } from '@/config/api/http';
import type { Payee } from '@/config/helpers/payees';

// no necesita mapper: la respuesta ya tiene la forma de Payee
export async function getPayee(document: string): Promise<Payee> {
  return http.get<Payee>(`/payees/${encodeURIComponent(document)}`);
}