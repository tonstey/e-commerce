import { create } from "zustand"

export const useProductStore = create((set) => ({
    products: null,

    setProducts: (products) => set({products}),

    createProduct: async (newProduct) => {
        if (!newProduct.name || !newProduct.price){
            return {success: false, message: "Please fill in all fields."}
        }

        if (!newProduct.imageLink) {
            imageLink = 'default'
        }
    
        const res = await fetch("/api/products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newProduct)
        })
        const data = await res.json()
        set((state) => ({products: [...state.products, data.data]}))

        return {success: true, message: "Product created successfully"}
    },

    fetchProducts: async () => {
        const res = await fetch("/api/products")
        const data = await res.json()
        set({products: data.data})
    },

    deleteProduct: async(pid) => {
        const res = await fetch(`/api/products/${pid}`, {
            method: "DELETE",
        })
        const data = res.json()

        if (!data.success) return {success: false, message: data.message}

        set(state => ({products: state.products.filter(product => product._id !== pid)}))
        return {success: true, message: data.message}
    },

    updateProduct: async(updatedProduct, pid) => {
        console.log('hi')
        const res = await fetch(`/api/products/${pid}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updatedProduct)
        })

        const data = await res.json()
   
        if (!data.success) return {success: false, message: "Product update failed."}
      
        set((state) => ({products: state.products.map( prev =>  prev._id === pid ? updatedProduct : prev)}))

        return {success: true, message: "Product updated successfully."}
    },
}))

