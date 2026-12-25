
import * as SecureStore from 'expo-secure-store';
import type { StorageAdapter } from '@/config/adapters/storage/storage.adapter';

export class SecureStoreAdapter implements StorageAdapter {
  getItem(key: string) {
    return SecureStore.getItemAsync(key);
  }

  setItem(key: string, value: string) {
    return SecureStore.setItemAsync(key, value);
  }

  removeItem(key: string) {
    return SecureStore.deleteItemAsync(key);
  }
}   