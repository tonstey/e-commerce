import React from "react";

import { useProductStore } from "../../store/product.js";

import Select from "react-select";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
} from "@chakra-ui/react";

export default function ProductEditor({
  openModal,
  closeModal,
  editProduct,
  type,
}) {
  let errorMessage;

  const { createProduct, updateProduct } = useProductStore();

  const [product, setProduct] = React.useState({
    name: "",
    price: "",
    imageLink: "",
    description: "",
    tag: "",
  });
  const [image, setImage] = React.useState(null);

  React.useEffect(() => {
    if (type === "edit") {
      setProduct({
        name: editProduct.name,
        price: editProduct.price,
        imageLink: editProduct.imageLink,
        description: editProduct.description,
        tag: editProduct.tag,
      });
    } else {
      setProduct({
        name: "",
        price: "",
        imageLink: "",
        description: "",
        tag: "",
      });
    }
  }, [openModal]);

  const handleProduct = async (reqType) => {
    if (!product.tag) {
      setProduct((prev) => {
        return { ...prev, tag: "None" };
      });
    }

    if (reqType === "add") {
      const { success, message } = await createProduct(product, image);
      if (!success) {
        alert(message);
      }
    } else {
      const { success, message } = await updateProduct(
        product,
        image,
        editProduct._id,
      );
      if (!success) {
        alert(message);
      }
    }

    setProduct({
      name: "",
      price: "",
      imageLink: "",
      description: "",
      tag: {},
    });
    closeModal();
  };

  const addFile = (event) => {
    if (event.target.files && event.target.files.length > 0) {
      setImage(event.target.files[0]);
    }
  };

  const tagOptions = [
    { value: "None", label: "None" },
    { value: "General Goods", label: "General Goods" },
    { value: "Grocery", label: "Grocery" },
    { value: "Clothing", label: "Clothing" },
    { value: "Electronics", label: "Electronics" },
    { value: "Home & Lifestyle", label: "Home & Lifestyle" },
    { value: "Tools & DIY", label: "Tools & DIY" },
    { value: "Beauty & Personal Care", label: "Beauty & Personal Care" },
    { value: "Kitchen & Dining", label: "Kitchen & Dining" },
    { value: "Fitness & Sports", label: "Fitness & Sports" },
    { value: "Toys & Games", label: "Toys & Games" },
  ];

  return (
    <>
      <Modal isOpen={openModal} onClose={closeModal}>
        <ModalOverlay />
        <ModalContent maxW={"50%"}>
          <ModalHeader>{`${
            type.charAt(0).toUpperCase() + type.slice(1)
          } Product`}</ModalHeader>
          <ModalCloseButton />

          <ModalBody>
            <div className="flex justify-between">
              <div className="flex w-[60%] flex-col flex-wrap">
                <div>
                  <h1 className="font-semibold">Product Name</h1>
                  <input
                    type="text"
                    className="w-[80%] rounded border border-gray-800 p-1"
                    value={product.name}
                    onChange={(e) =>
                      setProduct((prev) => {
                        return { ...prev, name: e.target.value };
                      })
                    }
                  />
                </div>

                <div>
                  <h1 className="mt-5 font-semibold">Price (in USD)</h1>
                  <input
                    type="number"
                    className="w-32 rounded border border-gray-800 p-1"
                    value={product.price}
                    min={"0"}
                    placeholder="$0.00"
                    step={"0.01"}
                    onChange={(e) =>
                      setProduct((prev) => {
                        return { ...prev, price: e.target.value };
                      })
                    }
                  />
                </div>

                <div>
                  <h1 className="mt-5 font-semibold">Product Description</h1>
                  <textarea
                    className="w-[80%] rounded border border-gray-800 p-1"
                    value={product.description}
                    onChange={(e) =>
                      setProduct((prev) => {
                        return { ...prev, description: e.target.value };
                      })
                    }
                  />
                </div>
              </div>

              <div className="w-[40%]">
                <h1 className="mt-2 font-semibold">Product Image File</h1>
                <input
                  type="file"
                  onChange={addFile}
                  accept=".png, .jpg, .jpeg"
                  className="mt-1 w-full overflow-hidden"
                />
                <img
                  src={product.imageLink || "../images/defaultImg.jpeg"}
                  className="m-auto mt-4 h-40 w-40 object-cover"
                />
              </div>
            </div>

            <div>
              <h1 className="mt-2 font-semibold">Tags</h1>
              <Select
                options={tagOptions}
                value={
                  tagOptions.find((opt) => opt.value === product.tag) ||
                  tagOptions[0]
                }
                onChange={(e) =>
                  setProduct((prev) => {
                    console.log(e);
                    return { ...prev, tag: e ? e.value : "None" };
                  })
                }
              />
            </div>
            {errorMessage ? (
              <p className="mt-2 text-red-500">{errorMessage}</p>
            ) : (
              <></>
            )}
          </ModalBody>

          <ModalFooter>
            <Button
              colorScheme="blue"
              mr={3}
              onClick={() => handleProduct(type)}
            >
              {type === "add" ? "Add Product" : "Edit Product"}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
