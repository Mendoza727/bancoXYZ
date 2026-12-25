import { getBalance } from "@/actions/balance/get-balance";
import { useQuery } from "@tanstack/react-query";

export function useBalance() {
    return useQuery({ queryKey: ['balance'], queryFn: getBalance });
}