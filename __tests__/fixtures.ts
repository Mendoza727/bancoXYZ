import type { Transfer } from '@/domain/entities/transfer';

export const carlos = { document: '900000001', name: 'Carlos Andrés Rodríguez' };
export const maria = { document: '900000002', name: 'María Fernanda Torres' };

export function buildTransfer(changes: Partial<Transfer> = {}): Transfer {
  return { amount: 20000, currency: 'COP', date: '2026-12-24', status: 'sent', payee: carlos, ...changes };
}
