import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

export const useBookStore = create((set) => ({
  books: [],
  selectedBook: null,
  isLoading: false,
  total: 0,
  page: 1,
  totalPages: 1,

  getBooks: async (params = {}) => {
    set({ isLoading: true });
    try {
      const query = new URLSearchParams(params).toString();
      const res = await axiosInstance.get(`/books?${query}`);
      set({
        books: res.data.books,
        total: res.data.total,
        page: res.data.page,
        totalPages: res.data.totalPages,
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch books");
    } finally {
      set({ isLoading: false });
    }
  },

  getBookById: async (id) => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.get(`/books/${id}`);
      set({ selectedBook: res.data });
      return res.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch book");
      return null;
    } finally {
      set({ isLoading: false });
    }
  },

  addBook: async (data) => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.post("/books", data);
      set((state) => ({ books: [res.data, ...state.books] }));
      toast.success("Book added successfully");
      return res.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add book");
      return null;
    } finally {
      set({ isLoading: false });
    }
  },

  updateBook: async (id, data) => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.put(`/books/${id}`, data);
      set((state) => ({
        books: state.books.map((b) => (b._id === id ? res.data : b)),
        selectedBook:
          state.selectedBook?._id === id ? res.data : state.selectedBook,
      }));
      toast.success("Book updated successfully");
      return res.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update book");
      return null;
    } finally {
      set({ isLoading: false });
    }
  },

  deleteBook: async (id) => {
    try {
      await axiosInstance.delete(`/books/${id}`);
      set((state) => ({
        books: state.books.filter((b) => b._id !== id),
      }));
      toast.success("Book deleted successfully");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete book");
      return false;
    }
  },

  clearSelectedBook: () => set({ selectedBook: null }),
}));
