import { SecureStoreAdapter } from "../adapters/storage/secure-store.adapter";
import type { StorageAdapter } from "../adapters/storage/storage.adapter";

export const TOKEN_KEY = 'token';
export const storage: StorageAdapter = new SecureStoreAdapter();