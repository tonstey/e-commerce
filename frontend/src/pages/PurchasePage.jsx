import React from "react";
import NavBar from "../components/Navbar";
import ShoppingCartItem from "../components/ShoppingCartItem";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/user";
import { useProductStore } from "../../store/product";

export default function PurchasePage() {

    const navigate = useNavigate()
    const {activeUser} = useUserStore()
    const {products, fetchProducts} = useProductStore()

    

    React.useState(() => { 
        if (!products) {
            fetchProducts()
        }
    }, [])

    if (activeUser && products) {
        var cartAmount = activeUser.shoppingCart.reduce((total, item) => {
            let product = products.find(unit => unit._id === item.product)
            let totalItemPrice = item.quantity * product.price
            return totalItemPrice
        }, 0)

        var taxAmount = cartAmount * 0.0725
    }

    return (
        <>
            <NavBar />

            <div className="flex flex-col items-center lg:items-start lg:flex-row w-[98%] justify-evenly mt-8">

                <div className="w-[50rem]">
                   
                    <h1 className="text-3xl font-bold">Shopping Cart</h1>
                   
                    <hr className="border-1 w-full bg-black mt-1"/>

                    <div className="flex flex-col mt-6 gap-6">
                        {
                            activeUser && activeUser.shoppingCart.length > 0 ? 
                            activeUser.shoppingCart.map( item => <ShoppingCartItem cartItem={item}/>) : 
                            <h1>There are no items in the cart</h1>
                        }
              
                    </div>
                </div>

                <div className="flex flex-col mt-10 lg:mt-0 w-[16rem] h-[11rem] border p-3 rounded-lg border-slate-400 shadow-lg ">
                    <div className="flex justify-between mb-1">
                        <h1>Subtotal: </h1>
                        <h1>{`$${cartAmount ? cartAmount.toFixed(2) : '0.00'}`}</h1>
                    </div>
                    <div className="flex justify-between mb-1">
                        <h1>Tax: </h1>
                        <h1>{`$${taxAmount ? taxAmount.toFixed(2) : '0.00'}`}</h1>
                    </div>
                    <hr className="border mb-1"></hr>
                    <div className="flex justify-between mb-3">
                        <h1>Total: </h1>
                        <h1>{`$${cartAmount && taxAmount ? (cartAmount + taxAmount).toFixed(2) : '0.00'}`}</h1>
                    </div>

                    <button 
                        className="bg-slate-300 py-2 px-5 rounded-lg mx-auto mt-2" 
                        onClick={() => navigate('/thankyou')}>Continue to Payment</button>
                 
                </div>
            </div>
        </>
    )
}