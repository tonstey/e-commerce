import React from "react";

import {useNumberInput, HStack, Button, Input, Popover, PopoverArrow, PopoverCloseButton, PopoverBody, PopoverContent, PopoverHeader, PopoverTrigger} from "@chakra-ui/react"
import { Link, useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/user";


export default function SellProduct({itemProperties}) {
    // BEGIN QUANTITY
    const { value, getInputProps, getIncrementButtonProps, getDecrementButtonProps } =
    useNumberInput({
      step: 1,
      defaultValue: 0,
      min: 0,
      precision: 0,
    })

    const inc = getIncrementButtonProps()
    const dec = getDecrementButtonProps()
    const input = getInputProps()

    const navigate = useNavigate()
    const {activeUser, editCart} = useUserStore()

    const [openPopup, setOpenPopup] = React.useState(false)

    const addToShoppingCart= () => {
        if (activeUser){
            if (value > 0){
                editCart({product: itemProperties._id, quantity: value, action: 'add'}, activeUser)
                setOpenPopup(true)
                setTimeout(() => {
                    setOpenPopup(false)
                }, '1750');
            }
        }
        else{
            navigate('/login')
        }
    }
    // END QUANTITY

    return (
        <>
            <div className="w-72 h-[26rem] border-2 text-xl rounded-3xl bg-slate-50 flex flex-col shadow-xl">
                <div className="h-[55%] ">sdf</div>
                
                <div className="flex flex-col justify-center items-center flex-1 gap-4">
                    <Link to={`/products/${itemProperties._id}`} className="hover:underline">{itemProperties.name}</Link>
                    <HStack w={'10rem'}>
                        <Button {...dec} bg={'gray.200'}>-</Button>
                        <Input {...input} textAlign={'center'}/>
                        <Button {...inc} bg={'gray.200'}>+</Button>
                    </HStack>

                    <Popover isOpen={openPopup}>
                        <PopoverTrigger>
                            <Button w={'10rem'} h={'3rem'} bg={'gray.200'} onClick={addToShoppingCart}>Add to Cart</Button>
                        </PopoverTrigger>
                        <PopoverContent w={'10rem'} textAlign={'center'}>
                            <PopoverArrow />   
                            <PopoverHeader>Added to cart!</PopoverHeader>
                        </PopoverContent>
                    </Popover>
                </div>
               
            </div>
        </>
    )
}