import React from "react";

import NavBar from "../components/Navbar";
import ProductEditor from "../components/ProductEditor";
import ProductContainer from "../components/ProductContainer";


import { useProductStore } from "../../store/product";

export default function CreatePage() {

    const [productModal, setProductModal] =  React.useState(false)
    
    const { products, fetchProducts } = useProductStore()

    React.useEffect(() => {
        fetchProducts()
    },[])

    return (
        <>
            <NavBar />

            <div className="flex flex-col justify-center items-center mx-auto">
                <div className="flex mt-8 justify-between items-center w-[80%]">
                    <h1 className="text-4xl font-bold">Products</h1>
                    <button 
                        className="flex text-white bg-black items-center justify-center text-5xl w-16 h-16 pb-1.5 rounded-lg"
                        onClick={() => setProductModal(true)}
                    >
                        +
                    </button>
                </div>

                <hr className="h-0.4 w-[80%] bg-black mt-3"/>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-2  w-[75%] mt-8 ">
                    { products && products.length > 0 ?  products.map((item) => <ProductContainer key={item._id} product={item} />) : 
                        <p>There are no products in the store. Press the + icon to add one now!</p>}
                </div>
                
            </div>

            <ProductEditor
                openModal={productModal}
                closeModal={() => setProductModal(false)}
                type={"add"}
            />
        </>
    )
}