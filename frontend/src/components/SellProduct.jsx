import React from "react";

import {
  useNumberInput,
  HStack,
  Button,
  Input,
  Popover,
  PopoverArrow,
  PopoverContent,
  PopoverHeader,
  PopoverTrigger,
} from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";
import { useUserStore } from "../../store/user";

export default function SellProduct({ itemProperties }) {
  // BEGIN QUANTITY
  const {
    value,
    getInputProps,
    getIncrementButtonProps,
    getDecrementButtonProps,
  } = useNumberInput({
    step: 1,
    defaultValue: 0,
    min: 0,
    precision: 0,
  });

  const inc = getIncrementButtonProps();
  const dec = getDecrementButtonProps();
  const input = getInputProps();

  const navigate = useNavigate();
  const { activeUser, editCart } = useUserStore();

  const [openPopup, setOpenPopup] = React.useState(false);

  const addToShoppingCart = () => {
    if (activeUser) {
      if (value > 0) {
        const cartItem = {
          productID: itemProperties._id,
          productName: itemProperties.name,
          price: itemProperties.price,
          quantity: value,
          action: "add",
        };

        editCart(cartItem, activeUser);
        setOpenPopup(true);
        setTimeout(() => {
          setOpenPopup(false);
        }, "1750");
      }
    } else {
      navigate("/login");
    }
  };
  // END QUANTITY

  return (
    <>
      <div className="relative flex h-[26rem] w-72 flex-col rounded-3xl border-2 bg-slate-50 text-xl shadow-xl transition-all duration-200 hover:scale-110">
        <div className="absolute left-3 top-3 rounded-lg bg-slate-300 px-2 py-1 text-[0.9rem] font-semibold">
          ${itemProperties.price}
        </div>
        <div className="flex h-[55%] items-center justify-center overflow-hidden rounded-t-3xl border border-slate-300">
          <img
            className="h-[110%] w-[110%]"
            src={itemProperties.imageLink || "../images/defaultImg.jpeg"}
          ></img>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-4 px-1">
          <Link
            to={`/products/${itemProperties._id}`}
            className="overflow-clip text-center hover:underline"
          >
            {itemProperties.name}
          </Link>
          <HStack w={"10rem"}>
            <Button {...dec} bg={"gray.200"}>
              -
            </Button>
            <Input {...input} textAlign={"center"} />
            <Button {...inc} bg={"gray.200"}>
              +
            </Button>
          </HStack>

          <Popover isOpen={openPopup}>
            <PopoverTrigger>
              <Button
                w={"10rem"}
                h={"3rem"}
                bg={"gray.200"}
                onClick={addToShoppingCart}
              >
                Add to Cart
              </Button>
            </PopoverTrigger>
            <PopoverContent w={"10rem"} textAlign={"center"}>
              <PopoverArrow />
              <PopoverHeader>Added to cart!</PopoverHeader>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </>
  );
}
