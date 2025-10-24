import { useUserStore } from "../../store/user";

import { useNumberInput, HStack, Button } from "@chakra-ui/react";
import { FaTrash } from "react-icons/fa";

export default function ShoppingCartItem({ cartItem }) {
  console.log(cartItem);
  const { activeUser, editCart } = useUserStore();

  const { value, getIncrementButtonProps, getDecrementButtonProps } =
    useNumberInput({
      step: 1,
      defaultValue: cartItem.quantity,
      min: 0,
      precision: 0,
    });

  const inc = getIncrementButtonProps();
  const dec = getDecrementButtonProps();

  const addCart = async () => {
    await editCart(
      { productID: cartItem.productID, quantity: 1, action: "add" },
      activeUser,
    );
  };

  const removeCart = async () => {
    await editCart(
      { productID: cartItem.productID, quantity: 1, action: "remove" },
      activeUser,
    );
  };

  return (
    <>
      {cartItem && (
        <div className="flex h-56 justify-between rounded-3xl border p-4 shadow-lg">
          <div className="flex flex-1">
            <div className="flex h-48 w-56 items-center justify-center overflow-hidden">
              <img
                className="h-[110%] w-[110%]"
                src={cartItem.imageLink || "../images/defaultImg.jpeg"}
              ></img>
            </div>

            <div className="ml-2 flex flex-1 flex-col">
              <h1 className="text-lg font-semibold">{cartItem.productName}</h1>
            </div>
          </div>

          <div className="flex w-52 flex-col items-center justify-evenly">
            <HStack w={"12rem"}>
              <Button {...dec} w={"3rem"} bg={"gray.200"} onClick={removeCart}>
                {value > 1 ? <h1>-</h1> : <FaTrash />}
              </Button>
              <div className="w-24 border p-2 text-center">{value}</div>
              <Button {...inc} w={"3rem"} bg={"gray.200"} onClick={addCart}>
                +
              </Button>
            </HStack>
            <div className="w-full">
              <div className="my-1 flex w-full justify-between">
                <h1>{`Unit Price:`}</h1>{" "}
                <h1 className="font-bold">{`$${cartItem.price}`}</h1>
              </div>
              <div className="flex w-full justify-between">
                <h1>{`Total Price:`}</h1>{" "}
                <h1 className="font-bold">{`$${(
                  cartItem.quantity * cartItem.price
                ).toFixed(2)}`}</h1>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
