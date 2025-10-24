import { create } from "zustand";

export const useProductStore = create((set) => ({
  products: null,

  setProducts: (products) => set({ products }),

  fetchProducts: async (limit, category, sort) => {
    let sortQuery;
    if (sort === "default") {
      sortQuery = "priceSort=default&alphabetSort=default";
    } else {
      if (sort === "priceAsc") {
        sortQuery = "priceSort=asc";
      } else if (sort === "priceDesc") {
        sortQuery = "priceSort=desc";
      } else if (sort === "alphAsc") {
        sortQuery = "alphabetSort=asc";
      } else {
        sortQuery = "alphabetSort=desc";
      }
    }

    const res = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/api/products/?limit=${limit}&categories=${category}&${sortQuery}`,
    );
    const data = await res.json();
    set({ products: data.data.products });
    return data.data.count;
  },

  fetchSomeProducts: async (ids) => {
    const res = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/api/products/productSubset`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ids: ids }),
      },
    );
    const data = await res.json();
    return data.data;
  },

  createProduct: async (newProduct, image) => {
    if (!newProduct.name || !newProduct.price) {
      return { success: false, message: "Please fill in all fields." };
    }

    if (!newProduct.imageLink) {
      newProduct.imageLink = "default";
    }

    const formData = new FormData();
    if (image) {
      formData.append("image", image);
    }
    formData.append("product", JSON.stringify(newProduct));

    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/products/create`,
        {
          method: "POST",
          body: formData,
        },
      );

      if (!res.ok) {
        const error = await res.json();
        return {
          success: false,
          message: error.message || "Failed to create product",
        };
      }

      const data = await res.json();
      set((state) => ({ products: [...state.products, data.data] }));

      return { success: true, message: "Product created successfully" };
    } catch (error) {
      return {
        success: false,
        message: "Error occurred while creating the product",
      };
    }
  },

  updateProduct: async (updatedProduct, image, pid) => {
    // BEGIN TYPE CHECKING
    if (!updatedProduct.name || !updatedProduct.price) {
      return { success: false, message: "Please fill in all fields." };
    }

    if (!updatedProduct.imageLink) {
      updatedProduct.imageLink = "default";
    }
    // END

    // BEGIN FORM DATA
    const formData = new FormData();
    if (image) {
      formData.append("image", image);
    }
    formData.append("product", JSON.stringify(updatedProduct));
    // END

    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/products/${pid}`,
        {
          method: "PUT",
          body: formData,
        },
      );

      if (!res.ok) {
        const error = await res.json();
        return {
          success: false,
          message: error.message || "Failed to update product",
        };
      }

      const data = await res.json();
      const returnedProduct = data.data;
      set((state) => ({
        products: state.products.map((prev) =>
          prev._id === returnedProduct._id ? returnedProduct : prev,
        ),
      }));
      return { success: true, message: "Product updated successfully." };
    } catch (error) {
      return {
        success: false,
        message: "Error occurred while updating the product",
      };
    }
  },

  deleteProduct: async (pid) => {
    const res = await fetch(
      `${import.meta.env.VITE_BACKEND_URL}/api/products/${pid}`,
      {
        method: "DELETE",
      },
    );
    const data = await res.json();

    if (!data.success) return { success: false, message: data.message };

    set((state) => ({
      products: state.products.filter((product) => product._id !== pid),
    }));
    return { success: true, message: data.message };
  },
}));
