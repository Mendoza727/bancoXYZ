import type { Transfer } from '@/domain/entities/transfer';

export type Payee = Transfer['payee'];

// la API no tiene lista de destinatarios: los sacamos de las transferencias, sin repetir
export function getRecentPayees(transfers: Transfer[]): Payee[] {
    const byDocument = new Map(transfers.map(({ payee }) => [payee.document, payee]));
    return [...byDocument.values()].slice(0, 3);
}