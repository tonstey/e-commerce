import { useNavigate } from "react-router-dom";

import NavBar from "../components/Navbar";
import ShoppingCartItem from "../components/ShoppingCartItem";
import { useUserStore } from "../../store/user";

export default function PurchasePage() {
  const navigate = useNavigate();
  const { activeUser } = useUserStore();

  if (activeUser && activeUser.shoppingCart.length > 0) {
    var cartAmount = activeUser.shoppingCart.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);

    var taxAmount = cartAmount * 0.0725;
  }

  return (
    <>
      <NavBar />

      <div className="mt-8 flex w-[98%] flex-col items-center justify-evenly lg:flex-row lg:items-start">
        <div className="w-[50rem]">
          <h1 className="text-3xl font-bold">Shopping Cart</h1>

          <hr className="border-1 mt-1 w-full bg-black" />

          <div className="mt-6 flex flex-col gap-6">
            {activeUser && activeUser.shoppingCart.length > 0 ? (
              activeUser.shoppingCart.map((item) => (
                <ShoppingCartItem key={item._id} cartItem={item} />
              ))
            ) : (
              <h1>There are no items in the cart</h1>
            )}
          </div>
        </div>

        <div className="mt-10 flex h-[11rem] w-[16rem] flex-col rounded-lg border border-slate-400 p-3 shadow-lg lg:mt-0">
          <div className="mb-1 flex justify-between">
            <h1>Subtotal: </h1>
            <h1>{`$${cartAmount ? cartAmount.toFixed(2) : "0.00"}`}</h1>
          </div>
          <div className="mb-1 flex justify-between">
            <h1>Tax: </h1>
            <h1>{`$${taxAmount ? taxAmount.toFixed(2) : "0.00"}`}</h1>
          </div>
          <hr className="mb-1 border"></hr>
          <div className="mb-3 flex justify-between">
            <h1>Total: </h1>
            <h1>{`$${
              cartAmount && taxAmount
                ? (cartAmount + taxAmount).toFixed(2)
                : "0.00"
            }`}</h1>
          </div>

          <button
            className="mx-auto mt-2 rounded-lg bg-slate-300 px-5 py-2"
            onClick={() => navigate("/thankyou")}
          >
            Continue to Payment
          </button>
        </div>
      </div>
    </>
  );
}
