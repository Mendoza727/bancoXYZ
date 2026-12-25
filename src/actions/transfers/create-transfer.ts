import { http } from '@/config/api/http';

export interface NewTransfer {
    amount: number;
    currency: string;
    document: string;
    date: string; // AAAA-MM-DD
    idempotencyKey: string;
}

export async function createTransfer({ amount, currency, document, date, idempotencyKey }: NewTransfer): Promise<void> {
    await http.post(
        '/transfer',
        { value: amount, currency, payeerDocument: document, transferDate: date },
        { headers: { 'Idempotency-Key': idempotencyKey } },
    );
}