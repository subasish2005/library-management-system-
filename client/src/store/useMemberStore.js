import { create } from "zustand";
import { axiosInstance } from "../lib/axios.js";
import toast from "react-hot-toast";

export const useMemberStore = create((set) => ({
  members: [],
  isLoading: false,

  getMembers: async (params = {}) => {
    set({ isLoading: true });
    try {
      const query = new URLSearchParams(params).toString();
      const res = await axiosInstance.get(`/auth/members?${query}`);
      set({ members: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch members");
    } finally {
      set({ isLoading: false });
    }
  },
}));
