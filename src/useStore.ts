// useStore.ts
import { create } from 'zustand'; // default export ではなく名前付きエクスポートに変更
import axiosInstance from './axiosInstance';

interface StoreState {
  data: any | null;
  error: string | null;
  isLoading: boolean;
  fetchData: (endpoint: string) => Promise<void>;
}

const useStore = create<StoreState>((set) => ({
  data: null,
  error: null,
  isLoading: false,
  fetchData: async (endpoint: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await axiosInstance.get(endpoint);
      set({ data: response.data, error: null });
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },
}));

export default useStore;
