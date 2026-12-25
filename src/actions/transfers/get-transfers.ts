import { http } from "@/config/api/http";
import { Transfer } from "@/domain/entities/transfer";
import { toTransfer, TransferResponse } from "@/infrastructure/mappers/transfer.mapper";

export async function getTransfers(): Promise<Transfer[]> {
    const response = await http.get<TransferResponse[]>('/transferlist');
    return response.map(toTransfer);
}