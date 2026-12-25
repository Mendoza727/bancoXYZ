import type { Balance } from "@/domain/entities/balance";

export interface BalanceResponse {
    accountBalance: number;
    currency: string;
}

export function toBalance(response: BalanceResponse): Balance {
    return { amount: response.accountBalance, currency: response.currency };
}