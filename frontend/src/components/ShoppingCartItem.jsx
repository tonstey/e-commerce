import React from "react";
import { useProductStore } from "../../store/product";
import { useUserStore } from "../../store/user";

import {useNumberInput, HStack, Button} from "@chakra-ui/react"
import { FaTrash } from "react-icons/fa";

export default function ShoppingCartItem ({cartItem}) {
    const {products} = useProductStore()
    const {activeUser, editCart} = useUserStore()

    const item = products.find(product => product._id === cartItem.product)

    const { value, getIncrementButtonProps, getDecrementButtonProps } =
    useNumberInput({
      step: 1,
      defaultValue: cartItem.quantity,
      min: 0,
      precision: 0,
    })

    const inc = getIncrementButtonProps()
    const dec = getDecrementButtonProps()
    

    const addCart = () => {
        editCart({product: cartItem.product, quantity: 1, action: 'add'}, activeUser)
    }

    const removeCart = () => {
        editCart({product: cartItem.product, quantity: 1, action: 'remove'}, activeUser)
    }

    return(
        <>
            {item &&
            
            <div className="flex justify-between border rounded-3xl shadow-lg h-56 p-4">
                <div className="flex flex-1">
                    <div className="h-48 w-56 bg-red-300"></div>

                    <div className="flex flex-col ml-2 flex-1">
                        <h1>{item.name}</h1>
                    </div>
                </div>

                <div className="flex flex-col items-center w-52 justify-evenly">
                    <HStack w={'12rem'}>
                        <Button {...dec} w={'3rem'} bg={'gray.200'} onClick={removeCart}>{value > 1 ? <h1>-</h1> : <FaTrash/>}</Button>
                        <div className="border p-2 w-24 text-center">{value}</div>
                        <Button {...inc} w={'3rem'} bg={'gray.200'} onClick={addCart}>+</Button>
                    </HStack>
                    <div className="w-full">
                        <div className="flex justify-between w-full my-1">
                            <h1>{`Unit Price:`}</h1> <h1 className="font-bold">{`$${item.price}`}</h1>
                        </div>
                        <div className="flex justify-between w-full">
                            <h1>{`Total Price:`}</h1> <h1 className="font-bold">{`$${(cartItem.quantity * item.price).toFixed(2)}`}</h1>
                        </div>
                    </div>
                </div>

            </div>
            }
        </>
    )
}