export interface Transfer {
    amount: number;
    currency: string;
    date: string; // AAAA-MM-DD
    status: 'scheduled' | 'sent';
    payee: { 
        document: string;
        name: string;
    }
}