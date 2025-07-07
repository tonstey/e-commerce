import React from "react";
import NavBar from "../components/Navbar";
import SellProduct from "../components/SellProduct";
import { useProductStore } from "../../store/product";
import { useUserStore } from "../../store/user";

import {Menu, MenuButton, MenuList, MenuItem, Box, Flex} from '@chakra-ui/react'
import { IoFilter } from "react-icons/io5";


export default function HomePage() {

    // BEGIN PAGE SETUP
    const {products, fetchProducts} = useProductStore()
    const {activeUser, getUser} = useUserStore()

    React.useEffect(() =>{
        fetchProducts()
        
    }, [])

    let displayProducts = products
    // END PAGE SETUP

    // BEGIN FILTER
    const filterItems = ['All','Shoes','Shirts','Pants','Socks']
    const [chooseCategory, setChooseCategory] = React.useState("All")

    if (chooseCategory != 'All'){
        displayProducts = products.filter(item => item.tag.label===chooseCategory)
    }
    // END FILTER

    return (
        <>
            <NavBar />
            
            <div className="flex flex-col justify-center items-center mx-auto">
                <div className="flex mt-8 justify-between items-center w-[80%]">
                        <h1 className="text-3xl font-bold">Browse Items</h1>

                        <Menu>
                            <MenuButton h={'2rem'} w={'8rem'} marginRight={'1.5rem'}>
                                <Flex
                                    w={'100%'}
                                    h={'100%'}
                                    flexDir={'row'}
                                    justifyContent={'flex-end'}
                                    alignItems={'center'}
                                >
                                    <Box as={IoFilter} fontSize="1.3rem" mr={'0.7rem'}/>
                                    <h1 className="text-lg tracking-widest">Filter</h1>
                                </Flex>
                           
                            </MenuButton>
                            <MenuList>
                                {filterItems.map(item => <MenuItem key={item} onClick={() =>setChooseCategory(item)}>{item}</MenuItem>)}
                                
                            </MenuList>
                        </Menu>
                        
                </div>

                <hr className="h-0.4 w-[80%] bg-black mt-3"/>

                <div className="mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-[82%] justify-items-center gap-y-24">
                    {displayProducts ? 
                        displayProducts.map(item => <SellProduct key={item._id} itemProperties={item}/>) : 
                        <h1 className="">There are no available products.</h1>}
                </div>
            </div>
        
        </>
    )
}