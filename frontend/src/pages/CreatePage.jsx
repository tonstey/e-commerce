import React from "react";

import NavBar from "../components/Navbar";
import ProductEditor from "../components/ProductEditor";
import ProductContainer from "../components/ProductContainer";

import { useProductStore } from "../../store/product";

export default function CreatePage() {
  const [productModal, setProductModal] = React.useState(false);

  const { products, fetchProducts } = useProductStore();

  React.useEffect(() => {
    fetchProducts(50);
  }, [setProductModal]);

  return (
    <>
      <NavBar />

      <div className="mx-auto flex flex-col items-center justify-center">
        <div className="mt-8 flex w-[80%] items-center justify-between">
          <h1 className="text-4xl font-bold">Products</h1>
          <button
            className="flex h-16 w-16 items-center justify-center rounded-lg bg-black pb-1.5 text-5xl text-white"
            onClick={() => setProductModal(true)}
          >
            +
          </button>
        </div>

        <hr className="h-0.4 mt-3 w-[80%] bg-black" />

        <div className="mt-8 grid w-[75%] grid-cols-1 items-center gap-2 gap-y-12 lg:grid-cols-3">
          {products && products.length > 0 ? (
            products.map((item) => (
              <ProductContainer key={item._id} product={item} />
            ))
          ) : (
            <p>
              There are no products in the store. Press the + icon to add one
              now!
            </p>
          )}
        </div>
      </div>

      <ProductEditor
        openModal={productModal}
        closeModal={() => setProductModal(false)}
        type={"add"}
      />
    </>
  );
}
