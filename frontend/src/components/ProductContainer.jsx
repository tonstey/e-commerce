import React from "react";
import ProductEditor from "./ProductEditor";
import { FaPenToSquare, FaTrash } from "react-icons/fa6"
import { useProductStore } from "../../store/product";

export default function ProductContainer ({product}) {

    const [productModal, setProductModal] =  React.useState(false)
    const {deleteProduct} = useProductStore()

    const handleDeleteProduct = async(pid) => {
        const {success, message} = await deleteProduct(pid)
        console.log("Success: ", success)
        console.log("Message: ", message)
    }

    return (
        <>
            <div className="w-64 outline">

                <div className="flex justify-between items-center">
                    <div className="flex flex-col ml-2">
                        <h1 className="text-2xl font-bold">{product.name}</h1> 
                        <h1 className="text-lg">{`$${product.price}`}</h1>
                    </div>
                    <div className="flex mr-2 items-center">
                        <div onClick={() => setProductModal(true)} className="flex w-8 h-8 pl-1 rounded-md justify-center items-center hover:cursor-pointer hover:bg-slate-300">
                            <FaPenToSquare className="text-2xl" />
                        </div>
                        <div onClick={() => handleDeleteProduct(product._id)} className="flex w-8 h-8 ml-1/2 rounded-md justify-center items-center hover:cursor-pointer hover:bg-red-300">
                            <FaTrash className="text-2xl" />
                        </div>
                    </div>
                    
                </div>
                
            </div>
            <ProductEditor
                openModal={productModal}
                closeModal={() => setProductModal(false)}
                editProduct={product}
                type={"edit"}
            />
        </>
    )
}