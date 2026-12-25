import type { Transfer } from '@/domain/entities/transfer';

export interface TransferFilters {
    name: string;
    minAmount: number | null; // null = sin límite
    maxAmount: number | null;
    from: string | null; // AAAA-MM-DD
    to: string | null;
}

export const EMPTY_FILTERS: TransferFilters = {
    name: '',
    minAmount: null,
    maxAmount: null,
    from: null,
    to: null,
};

// "María" → "maria": así se encuentra aunque escriban sin tilde
function normalize(text: string): string {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

// cuántos filtros de la hoja están puestos; el nombre no cuenta porque ya se ve en la lista
export function countSheetFilters({ minAmount, maxAmount, from, to }: TransferFilters): number {
    const hasAmount = minAmount !== null || maxAmount !== null;
    const hasDate = from !== null || to !== null;
    return Number(hasAmount) + Number(hasDate);
}

export function filterTransfers(transfers: Transfer[], filters: TransferFilters): Transfer[] {
    const { minAmount, maxAmount, from, to } = filters;
    const name = normalize(filters.name);

    return transfers.filter(
        ({ payee, amount, date }) =>
            normalize(payee.name).includes(name) &&
            (minAmount === null || amount >= minAmount) &&
            (maxAmount === null || amount <= maxAmount) &&
            (from === null || date >= from) &&
            (to === null || date <= to),
    );
}
