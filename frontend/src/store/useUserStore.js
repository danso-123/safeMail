import { create } from "zustand";
import api from "../services/api";

const useUserStore = create((set) => ({
  // ======================
  // STATE
  // ======================
  user: null,
  messageLogin: "",
  messageSignup: "",

  // ======================
  // SETTERS
  // ======================
  setUser: (user) => set({ user }),
  setMessageLogin: (messageLogin) => set({ messageLogin }),
  setMessageSignup: (messageSignup) => set({ messageSignup }),

  clearMessages: () =>
    set({
      messageLogin: "",
      messageSignup: "",
    }),

  // ======================
  // AUTH ACTIONS
  // ======================
  signup: async (email, password) => {
    try {
      await api.post("/signup", { email, password });

      set({
        messageSignup: "Signup successful!",
      });

      return { success: true };
    } catch (error) {
      const message =
        error.response?.data?.error || "Signup failed";

      set({ messageSignup: message });

      return { success: false, message };
    }
  },

  login: async (email, password) => {
    try {
      const res = await api.post("/login", { email, password });

      set({
        user: res.data.user,
        messageLogin: "Login successful!",
      });

      return { success: true, user: res.data.user };
    } catch (error) {
      const message =
        error.response?.data?.error || "Login failed";

      set({ messageLogin: message });

      return { success: false, message };
    }
  },

  logout: () =>
    set({
      user: null,
      messageLogin: "Logged out successfully!",
    }),
}));

export default useUserStore;
