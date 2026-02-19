import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

export const useReadingListStore = create((set) => ({
  readingList: [],
  isLoading: false,

  getReadingList: async () => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.get("/readinglist");
      set({ readingList: res.data });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch reading list"
      );
    } finally {
      set({ isLoading: false });
    }
  },

  addToReadingList: async (bookId) => {
    try {
      const res = await axiosInstance.post(`/readinglist/${bookId}`);
      set((state) => ({
        readingList: [res.data, ...state.readingList],
      }));
      toast.success("Added to reading list!");
      return res.data;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to add to reading list"
      );
      return null;
    }
  },

  removeFromReadingList: async (bookId) => {
    try {
      await axiosInstance.delete(`/readinglist/${bookId}`);
      set((state) => ({
        readingList: state.readingList.filter(
          (item) => item.bookId?._id !== bookId && item.bookId !== bookId
        ),
      }));
      toast.success("Removed from reading list");
      return true;
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to remove from reading list"
      );
      return false;
    }
  },

  isInReadingList: (bookId) => {
    const { readingList } = useReadingListStore.getState();
    return readingList.some(
      (item) => item.bookId?._id === bookId || item.bookId === bookId
    );
  },
}));
