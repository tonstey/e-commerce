import React from "react";

import NavBar from "../components/Navbar";
import SellProduct from "../components/SellProduct";

import { useProductStore } from "../../store/product";

import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  Box,
  Flex,
} from "@chakra-ui/react";
import { IoFilter } from "react-icons/io5";

export default function HomePage() {
  // BEGIN PAGE SETUP
  const [limitAmt, setLimitAmt] = React.useState(20);
  const [productLimit, setProductLimit] = React.useState(null);
  const [chooseCategory, setChooseCategory] = React.useState("All");
  const [chooseSort, setChooseSort] = React.useState("default");

  const [status, setStatus] = React.useState("idle");

  const { products, fetchProducts } = useProductStore();

  React.useEffect(() => {
    const getProducts = async () => {
      setStatus("loading");
      setProductLimit(
        await fetchProducts(limitAmt, chooseCategory, chooseSort),
      );
      setStatus("idle");
    };
    getProducts();
  }, [limitAmt, chooseCategory, chooseSort]);

  // END PAGE SETUP

  // BEGIN FILTER
  const filterItems = [
    "All",
    "General Goods",
    "Grocery",
    "Clothing",
    "Electronics",
    "Home & Lifestyle",
    "Tools & DIY",
    "Beauty & Personal Care",
    "Kitchen & Dining",
    "Fitness & Sports",
    "Toys & Games",
  ];

  // END FILTER

  return (
    <>
      <NavBar />

      <div className="mx-auto flex flex-col items-center justify-center">
        <div className="mt-8 flex w-[80%] items-center justify-between">
          <h1 className="text-3xl font-bold">Browse Items</h1>
          <div className="flex items-center gap-8">
            <Menu>
              <MenuButton className="rounded-lg p-2 hover:bg-slate-200">
                <h1 className="text-lg tracking-widest">Sort By</h1>
              </MenuButton>
              <MenuList>
                <MenuItem onClick={() => setChooseSort("default")}>
                  Date
                </MenuItem>
                <MenuItem onClick={() => setChooseSort("priceAsc")}>
                  Price: Lowest to Highest
                </MenuItem>
                <MenuItem onClick={() => setChooseSort("priceDesc")}>
                  Price: Highest to Lowest
                </MenuItem>
                <MenuItem onClick={() => setChooseSort("alphAsc")}>
                  Alphabet: A to Z
                </MenuItem>
                <MenuItem onClick={() => setChooseSort("alphDesc")}>
                  Alphabet: Z to A
                </MenuItem>
              </MenuList>
            </Menu>

            <Menu>
              <MenuButton
                h={"2rem"}
                w={"8rem"}
                marginRight={"1.5rem"}
                className="rounded-lg p-2 hover:bg-slate-200"
              >
                <Flex
                  w={"100%"}
                  h={"100%"}
                  flexDir={"row"}
                  justifyContent={"flex-end"}
                  alignItems={"center"}
                >
                  <Box as={IoFilter} fontSize="1.3rem" mr={"0.7rem"} />
                  <h1 className="text-lg tracking-widest">Filter</h1>
                </Flex>
              </MenuButton>
              <MenuList>
                {filterItems.map((item) => (
                  <MenuItem key={item} onClick={() => setChooseCategory(item)}>
                    {item}
                  </MenuItem>
                ))}
              </MenuList>
            </Menu>
          </div>
        </div>

        <hr className="h-0.4 mt-3 w-[80%] bg-black" />

        {status === "idle" ? (
          <div className="mx-auto my-12 flex w-[82%] flex-col items-center gap-12">
            <div className="grid w-full grid-cols-1 justify-items-center gap-y-24 md:grid-cols-2 lg:grid-cols-3">
              {products ? (
                products.map((item) => (
                  <SellProduct key={item._id} itemProperties={item} />
                ))
              ) : (
                <h1 className="">There are no available products.</h1>
              )}
            </div>
            {productLimit < limitAmt ? (
              ""
            ) : (
              <button
                className="bottom-2 rounded-lg border border-slate-500 px-4 py-2 text-xl shadow-lg hover:bg-slate-300"
                onClick={() => setLimitAmt((prev) => (prev += 5))}
              >
                Show More
              </button>
            )}
          </div>
        ) : (
          <img src="loading.jpg" className="h-[25%]" />
        )}
      </div>
    </>
  );
}
