import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useUserStore = create(
  persist(
    (set) => ({
      activeUser: null,

      createUser: async (newUser) => {
        if (!newUser.username || !newUser.password || !newUser.email) {
          return { success: false, message: "Please fill out all fields" };
        }

        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/users/register`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(newUser),
        });

        const data = await res.json();

        if (!data.success) return { success: false, message: data.message };

        return { success: true, message: "User created successfully." };
      },

      getUser: async (userData) => {
        if (!userData.username || !userData.password) {
          return { success: false, message: "Please provide all fields" };
        }

        const resToken = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/users/login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userData),
        });

        const data = await resToken.json();

        if (!data.success) return { success: false, message: data.message };

        const token = data.data;

        const resInfo = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/users/`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const dataInfo = await resInfo.json();

        if (!dataInfo.success)
          return { success: false, message: dataInfo.message };
        set({ activeUser: dataInfo.data[0] });

        return { success: true, message: "User logged in successfully" };
      },

      editCart: async (product, userData) => {
        const res = await fetch(
          `${import.meta.env.VITE_BACKEND_URL}/api/users/editCart/${userData._id}?action=${product.action}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(product),
          },
        );
        const data = await res.json();

        if (!data.success) return { success: false, message: data.message };

        if (data.data && typeof data.data === "object") {
          const updatedCart = Array.isArray(data.data) ? [...data.data] : [];
          set((state) => ({
            activeUser: {
              ...state.activeUser,
              shoppingCart: updatedCart,
            },
          }));
          return { success: true, message: "Item added successfully" };
        } else {
          console.error("Unexpected response structure:", data);
          return { success: false, message: "Failed to update user data" };
        }
      },

      logout: () => {
        set({ activeUser: null });
      },
    }),

    {
      name: "user-storage",
      storage: {
        getItem: (name) => localStorage.getItem(name),
        setItem: (name, value) => localStorage.setItem(name, value),
        removeItem: (name) => localStorage.removeItem(name),
      },
    },
  ),
);
