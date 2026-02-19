import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

export const useBorrowingStore = create((set) => ({
  myBorrowings: [],
  allBorrowings: [],
  pendingRequests: [],
  overdueBorrowings: [],
  dueSoonBooks: [],
  myStats: { borrowed: 0, overdue: 0, totalRead: 0 },
  librarianStats: { totalBooks: 0, issued: 0, overdue: 0, pending: 0 },
  isLoading: false,

  // Student actions
  requestBorrow: async (bookId) => {
    try {
      const res = await axiosInstance.post(`/borrowings/request/${bookId}`);
      toast.success("Borrow request submitted!");
      return res.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to request borrow");
      return null;
    }
  },

  getMyBorrowings: async (status) => {
    set({ isLoading: true });
    try {
      const query = status ? `?status=${status}` : "";
      const res = await axiosInstance.get(`/borrowings/my${query}`);
      set({ myBorrowings: res.data });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch borrowings"
      );
    } finally {
      set({ isLoading: false });
    }
  },

  getMyStats: async () => {
    try {
      const res = await axiosInstance.get("/borrowings/my/stats");
      set({ myStats: res.data });
    } catch (error) {
      console.error("getMyStats error:", error);
    }
  },

  getDueSoon: async () => {
    try {
      const res = await axiosInstance.get("/borrowings/my/due-soon");
      set({ dueSoonBooks: res.data });
    } catch (error) {
      console.error("getDueSoon error:", error);
    }
  },

  // Librarian actions
  getAllBorrowings: async (status) => {
    set({ isLoading: true });
    try {
      const query = status ? `?status=${status}` : "";
      const res = await axiosInstance.get(`/borrowings/all${query}`);
      set({ allBorrowings: res.data });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch borrowings"
      );
    } finally {
      set({ isLoading: false });
    }
  },

  getPendingRequests: async () => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.get("/borrowings/pending");
      set({ pendingRequests: res.data });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch pending requests"
      );
    } finally {
      set({ isLoading: false });
    }
  },

  approveRequest: async (id) => {
    try {
      const res = await axiosInstance.patch(`/borrowings/approve/${id}`);
      set((state) => ({
        pendingRequests: state.pendingRequests.filter((r) => r._id !== id),
      }));
      toast.success("Request approved!");
      return res.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to approve request");
      return null;
    }
  },

  rejectRequest: async (id) => {
    try {
      const res = await axiosInstance.patch(`/borrowings/reject/${id}`);
      set((state) => ({
        pendingRequests: state.pendingRequests.filter((r) => r._id !== id),
      }));
      toast.success("Request rejected");
      return res.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to reject request");
      return null;
    }
  },

  processReturn: async (id) => {
    try {
      const res = await axiosInstance.patch(`/borrowings/return/${id}`);
      set((state) => ({
        allBorrowings: state.allBorrowings.map((b) =>
          b._id === id ? res.data : b
        ),
        overdueBorrowings: state.overdueBorrowings.filter((b) => b._id !== id),
      }));
      toast.success("Book return processed!");
      return res.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to process return");
      return null;
    }
  },

  getOverdueBorrowings: async () => {
    set({ isLoading: true });
    try {
      const res = await axiosInstance.get("/borrowings/overdue");
      set({ overdueBorrowings: res.data });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch overdue books"
      );
    } finally {
      set({ isLoading: false });
    }
  },

  getLibrarianStats: async () => {
    try {
      const res = await axiosInstance.get("/borrowings/stats");
      set({ librarianStats: res.data });
    } catch (error) {
      console.error("getLibrarianStats error:", error);
    }
  },
}));
