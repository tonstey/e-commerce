import React from "react";
import NavBar from "../components/Navbar";

import { useUserStore } from "../../store/user";
import { useProductStore } from "../../store/product";

import {useNumberInput, HStack, Button, Input} from "@chakra-ui/react"
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { useParams, useNavigate } from "react-router-dom";

import CustomerReviews from "../components/CustomerReviews";


export default function ProductPage() {
    // BEGIN PAGE SETUP
    const {productid} = useParams()

    const [productData, setProductData] = React.useState(null)

    React.useEffect(()=>{
        fetch(`/api/products/${productid}`).then(res => res.json()).then(data => setProductData(data.data))
    },[])

    const { activeUser } = useUserStore()
    // END PAGE SETUP

    // BEGIN QUANTITY SECTION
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

    const addToShoppingCart= () => {

    }
    // END QUANTITY SECTION

    // BEGIN SUGGESTED ITEMS
    const [startIndex, setStartIndex] = React.useState(0)
    const items = ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5", "Item 6"]

    const handleScrollRight = () => {
        if (startIndex < items.length - 1) {
        setStartIndex((prevIndex) => prevIndex + 1);
        }
    }

    const handleScrollLeft = () => {
        if (startIndex > 0) {
        setStartIndex((prevIndex) => prevIndex - 1);
        }
    }
    // END SUGGESTED ITEMS

    // BEGIN REVIEW SECTION
    const stars = [1, 2, 3, 4, 5]

    const [starRating, setStarRating] = React.useState(0)
    const [hoverNum, setHoverNum] = React.useState(0)
    const [review, setReview] = React.useState('')
    const [anonymous, setAnonymous] = React.useState(false)

    const {updateProduct} = useProductStore()

    const navigate = useNavigate()
    const submitReview = () => {
        if (activeUser){

            if (review) {
                const reviewName = anonymous ? 'An anonymous user' : activeUser.username

                productData.reviews.push({
                    rating: starRating,
                    reviewName: reviewName,
                    reviewDescription: review,
                    reviewDate: new Date(),
                })

                const avgRating = productData.reviews.reduce((total, product) => total + product.rating, 0) / productData.reviews.length
                productData.averageRating = avgRating

                updateProduct(productData, productid)
            }
        }
        else {
            navigate('/login')
        }
    }
    // END REVIEW SECTION

    return (
        <>
            {!productData ? <h1>LOADING</h1> : <>
            <NavBar/>
            <div className="flex flex-wrap justify-around w-[84%] mx-auto my-20">
                <h1 className="w-[24rem]  bg-yellow-200 min-h-96">{}</h1>

                <div className="flex flex-col flex-wrap w-[45%] items-center gap-4">
                    <h1 className="text-3xl font-bold">{productData.name}</h1>
                    <h1 className="text-2xl">{`$${productData.price}`}</h1>
                    <div className="flex justify-center w-[80%]">
                        <h1 className="mr-3">Tag:</h1>
                        <h1 className="text-sm bg-gray-200 rounded-lg px-5 py-1">{}</h1>                
                    </div>

                    <p className="w-[90%]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
                    </p>

                    <HStack w={'12rem'}>
                        <Button {...dec} bg={'gray.200'}>-</Button>
                        <Input {...input} textAlign={'center'}/>
                        <Button {...inc} bg={'gray.200'}>+</Button>
                    </HStack>

                    <Button w={'12rem'} h={'3rem'} bg={'gray.200'}>Add to Cart</Button>
                </div>
        
            </div>
            <h1 className="text-xl italic mx-auto w-[60%] my-4">You may also like ...</h1>

            <div className=" flex w-[60%] h-64 mx-auto mb-12 justify-between items-center border border-gray-300 rounded-lg overflow-hidden relative">
                <button
                        onClick={handleScrollLeft}
                        className="mt-2 px-4 py-2 bg-slate-200 text-black rounded-lg"
                    >
                    <FaChevronLeft/>
                </button>

                <div
                    className="flex bg-black  transition-transform duration-300  overflow-hidden gap-x-[20%] w-[80%]"
                    
                    >
                    {items.map((item, index) => (
                        <div
                            key={index}
                            style={{ transform: `translateX(-${startIndex * 120}%)` }}
                            className="flex-shrink-0 transition-transform duration-300 w-64 h-12 flex items-center justify-center bg-gray-200 border-r border-gray-300"
                        >
                        {item}
                        </div>
                    ))}
                </div>
    
                <button
                    onClick={handleScrollRight}
                    className="mt-2 px-4 py-2 bg-slate-200 text-black rounded-lg"
                >
                    <FaChevronRight/>
                </button>
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start w-[80%] mx-auto mb-10">
                <div className="flex flex-col w-[20rem] flex-wrap">
                    <h1 className="text-xl font-medium mb-3 mx-auto">Customer Average Ratings</h1>
                    <div className="flex flex-col justify-evenly items-center flex-wrap my-3">
                        <div className="flex mb-3">
                            {stars.map(id => 
                                <FaStar id={id} fontSize={'1.4rem'} 
                                    color={`${id <= productData.averageRating ? '#FFEA00' : '#CBCBCB'}`}            
                                />     
                            )}
                        </div>
                        <h1>{`${productData.averageRating.toFixed(2)} out of 5 stars (${productData.reviews.length})`}</h1>
                    </div>   
                    
                </div>
                <div className="flex flex-col flex-1 min-w-[20rem]">
                    <h1 className="text-2xl font-medium">Customer Reviews</h1>

                    <div className="flex flex-col mt-3 gap-10">
                        {productData.reviews.length > 0 ? 
                        productData.reviews.map( review => <CustomerReviews reviewData={review}/>)
                   
                         : 
                        <p>There are no reviews for this product yet</p>
                        }
                    </div>

                </div>
                
            </div>

            <div className="mb-96  w-[70%] p-2 mx-auto">
                <h1 className="text-2xl font-semibold mb-2">Write a review</h1>
                
            
                <textarea 
                    className="block border p-2 w-full"
                    placeholder="Write your review here"
                    rows={'7'} 
                    value={review} 
                    onChange={(e)=>setReview(e.target.value)}>    
                </textarea>
                <div className="flex flex-wrap items-center mt-5 justify-between">
                    <div className="flex justify-center items-center">
                            {stars.map(id => 
                                    <FaStar id={id} fontSize={'3.5rem'} 
                                            color={`${id <= starRating ? '#FFEA00' : id <= hoverNum ? '#FEF3C7' : '#CBCBCB'}`}
                                            onMouseEnter={() => setHoverNum(id)}
                                            onClick={() =>setStarRating(id)}
                                    />
                        
                            )}
                    </div>
                    <div>
                        <button className="text-lg bg-slate-300 py-3 px-6 rounded-lg mr-3" onClick={submitReview}>Submit Review</button>
                        <input type="checkbox" name="isAnonymous" className="mr-1" checked={anonymous} onChange={()=>setAnonymous(prev=>!prev)}></input>
                        <label htmlFor="isAnonymous">Anonymous?</label>
                    </div>
                </div>
                
            </div>
            </>}
        </>
    )
}