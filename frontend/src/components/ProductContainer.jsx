import React from "react";

import ProductEditor from "./ProductEditor";
import { useProductStore } from "../../store/product";

import { FaPenToSquare, FaTrash } from "react-icons/fa6";

export default function ProductContainer({ product }) {
  const [productModal, setProductModal] = React.useState(false);
  const { deleteProduct } = useProductStore();

  const handleDeleteProduct = async (pid) => {
    const { success, message } = await deleteProduct(pid);
    if (!success) {
      alert(message);
    }
  };

  return (
    <>
      <div className="w-64 outline">
        <div className="flex w-full items-center justify-between">
          <div className="ml-2 flex flex-col overflow-hidden">
            <h1 className="text-2xl font-bold">{product.name}</h1>
            <h1 className="text-lg">{`$${product.price}`}</h1>
          </div>
          <div className="mr-2 flex items-center">
            <div
              onClick={() => setProductModal(true)}
              className="flex h-8 w-8 items-center justify-center rounded-md pl-1 hover:cursor-pointer hover:bg-slate-300"
            >
              <FaPenToSquare className="text-2xl" />
            </div>
            <div
              onClick={() => handleDeleteProduct(product._id)}
              className="ml-1/2 flex h-8 w-8 items-center justify-center rounded-md hover:cursor-pointer hover:bg-red-300"
            >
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
  );
}
