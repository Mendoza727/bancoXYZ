import { http } from '@/config/api/http';
import type { Balance } from '@/domain/entities/balance';
import { toBalance, type BalanceResponse } from '@/infrastructure/mappers/balance.mapper';

export async function getBalance(): Promise<Balance> {
    const response = await http.get<BalanceResponse>('/balance');

    return toBalance(response);
}