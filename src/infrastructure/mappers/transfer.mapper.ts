import { getTodayInBogota } from "@/config/helpers/date";
import { Transfer } from "@/domain/entities/transfer";

export interface TransferResponse {
    value: number;
    date: string; // AAAA-MM-DD
    currency: string;
    payeer: {
        document: string;
        name: string;
    }
}

export function toTransfer(response: TransferResponse): Transfer {
    return {
        amount: response.value,
        date: response.date,
        currency: response.currency,
        // si la api no manda el estado: un fecha fuutura = scheduled, una fecha pasada = sent
        status: response.date > getTodayInBogota() ? 'scheduled' : 'sent',
        payee: {
            document: response.payeer.document,
            name: response.payeer.name
        }
    }
}