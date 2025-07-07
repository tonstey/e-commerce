import React from "react";

import Select from 'react-select'
import { Modal, ModalOverlay, ModalContent, ModalHeader,
         ModalFooter, ModalBody, ModalCloseButton, Button } from '@chakra-ui/react'

import { useProductStore } from "../../store/product.js";


export default function ProductEditor({openModal, closeModal, editProduct, type}) {
    let errorMessage

    const { createProduct, updateProduct } = useProductStore()

    const [product, setProduct] = React.useState( {
        name: "",
        price: "",
        imageLink: "",
        description: "",
        tag: "",
    })
    const [image, setImage] = React.useState(null)
  

    React.useEffect (() => {
        if (type === "edit") {
            setProduct({
                name: editProduct.name,
                price: editProduct.price,
                imageLink: editProduct.imageLink,
                description: editProduct.description,
                tag: editProduct.tag,
            })
        }
    }, [openModal])  

    const handleProduct = async (reqType) => {
        let success, message, imgSuccess, imgMessage

        if (!product.tag) {
            setProduct(prev => {
                return {...prev, tag: "None",}
            })
        }

        if (reqType === "add") {
            const { success, message } = await createProduct(product)
          
        }
        else {
            const { success, message } = await updateProduct(product, editProduct._id)
  
        }

        if (!success){
            errorMessage = message
            console.log('bye')
        }
        
        setProduct({
            name: "",
            price: "",
            imageLink: "",
            description: "",
            tag: {},
        })
        closeModal()
        
    
    }

    const addFile = (event) => {
        if (event.target.files && event.target.files.length > 0){
            
            console.log(event.target.files[0])
            setImage(event.target.files[0])
        }
    }

    const tagOptions = [
        {value: "none", label: "None"},
        {value: "shirts", label: "Shirts"},
        {value: "pants", label: "Pants"},
    ]

    return (
        <>
            <Modal isOpen={openModal} onClose={closeModal}>
                <ModalOverlay/>
                <ModalContent maxW={"50%"}>
                    <ModalHeader>{`${type.charAt(0).toUpperCase() + type.slice(1)} Product`}</ModalHeader>
                    <ModalCloseButton />

                    <ModalBody>
                        <div className="flex justify-between">
                            <div className="w-[60%] flex flex-col flex-wrap">
                                <div>                        
                                    <h1 className="font-semibold">Product Name</h1>
                                    <input 
                                        type="text" 
                                        className="border border-gray-800 rounded p-1 w-[80%]" 
                                        value={product.name}
                                        onChange={(e) => setProduct(prev => {return {...prev, name: e.target.value}})}   
                                    />
                                </div>

                                <div>
                                    <h1 className="font-semibold mt-5">Price (in USD)</h1>
                                    <input 
                                        type="number" 
                                        className="border border-gray-800 rounded p-1 w-32"
                                        value={product.price}
                                        min={"0"}
                                        placeholder="$0.00"
                                        step={"0.01"}
                                        onChange={(e) => setProduct(prev => {return {...prev, price: e.target.value}})}
                                    />
                                </div>

                                <div> 
                                    <h1 className="font-semibold mt-5">Product Description</h1>
                                    <textarea 
                                        className="border border-gray-800 rounded p-1 w-[80%]"
                                        value={product.description}
                                        onChange={(e) => setProduct(prev => {return {...prev, description: e.target.value}})}
                                    />
                                </div>
                            </div>

                            <div className="w-[40%]">
                                <h1 className="font-semibold mt-2">Product Image File</h1>
                                <input type="file" onChange={addFile} accept=".png, .jpg, .jpeg" className="w-full mt-1 overflow-hidden"/>
                                <img src={product.imageLink ||"../images/defaultImg.jpeg"} className="w-40 h-40 m-auto mt-4 object-cover "/>
                            </div>
                        </div>



                        <div>
                            <h1 className="font-semibold mt-2">Tags</h1>
                            <Select 
                                options={tagOptions} 
                                defaultValue={product.tag || tagOptions[0]}
                                onChange={(e) => setProduct(prev => {return {...prev, tag: e.value}})} //Specific for Select Component
                            />
                        </div>
                        {errorMessage ? <p className="text-red-500 mt-2">{errorMessage}</p> : <></>}
       
                    </ModalBody>

                    <ModalFooter>
                        <Button colorScheme='blue' mr={3} onClick={() => handleProduct(type)}>
                        {type === "add" ? "Add Product" : "Edit Product"}
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </>
    )
}