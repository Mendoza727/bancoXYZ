import { getTransfers } from "@/actions/transfers/get-transfers";
import { Transfer } from "@/domain/entities/transfer";
import { useQuery } from "@tanstack/react-query";

export function useTransfers() {
    return useQuery<Transfer[], Error>({
        queryKey: ['transfers'],
        queryFn: getTransfers,
    });
}