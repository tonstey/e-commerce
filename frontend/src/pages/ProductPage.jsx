import React from "react";
import NavBar from "../components/Navbar";

import { useUserStore } from "../../store/user";
import { createComment } from "../../store/comment";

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
import { FaStar } from "react-icons/fa";
import { useParams, useNavigate } from "react-router-dom";

import CustomerReviews from "../components/CustomerReviews";

export default function ProductPage() {
  // BEGIN PAGE SETUP
  const { productid } = useParams();
  const { activeUser, editCart } = useUserStore();

  const [productData, setProductData] = React.useState(null);
  const [commentsData, setCommentsData] = React.useState(null);

  const [openPopup, setOpenPopup] = React.useState(false);

  const [commentAmt, setCommentAmt] = React.useState(0);
  const [commentsLimit, setCommentsLimit] = React.useState(10);
  const [averageRating, setAverageRating] = React.useState(0);
  const [addCommentTrigger, setAddCommentTrigger] = React.useState(0);

  React.useEffect(() => {
    const setup = async () => {
      await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/products/${productid}`,
      )
        .then((res) => res.json())
        .then((data) => setProductData(data.data));
    };
    setup();
  }, [productid]);

  React.useEffect(() => {
    const setup = async () => {
      await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/comments/product/${productid}?limit=${commentsLimit}`,
      )
        .then((res) => res.json())
        .then((data) => {
          setCommentsData(data.data.commentList);
          setCommentAmt(data.data.commentAmt);
          setAverageRating(
            productData
              ? Object.values(productData.ratings).reduce(
                  (total, user) => total + user.rating,
                  0,
                ) / Object.keys(productData.ratings).length
              : 0,
          );
        });
    };
    setup();
  }, [productData, commentsLimit, addCommentTrigger]);

  // END PAGE SETUP

  // BEGIN QUANTITY SECTION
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

  const addToShoppingCart = () => {
    if (activeUser) {
      if (value > 0) {
        const cartItem = {
          productID: productData._id,
          productName: productData.name,
          price: productData.price,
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
  // END QUANTITY SECTION

  // BEGIN REVIEW SECTION
  const stars = [1, 2, 3, 4, 5];

  const [starRating, setStarRating] = React.useState(0);
  const [hoverNum, setHoverNum] = React.useState(0);
  const [review, setReview] = React.useState("");
  const [anonymous, setAnonymous] = React.useState(false);

  const navigate = useNavigate();
  const submitReview = async () => {
    if (activeUser) {
      if (review) {
        const comment = {
          productID: productid,
          userID: activeUser._id,
          anonymous: anonymous,
          rating: starRating,
          reviewName: anonymous ? "An anonymous user" : activeUser.username,
          reviewDescription: review,
        };

        productData.ratings[activeUser._id] = {
          rating: starRating,
          name: activeUser.username,
        };

        const { success, message } = await createComment(comment);
        if (!success) {
          alert("HELLO:" + message);
          return;
        }

        setReview("");
        setStarRating(0);
        setAnonymous(false);
        setAddCommentTrigger((prev) => prev + 1);
      }
    } else {
      navigate("/login");
    }
  };
  // END REVIEW SECTION

  return (
    <>
      {!productData ? (
        <h1>LOADING</h1>
      ) : (
        <>
          <NavBar />
          <div className="mx-auto my-20 flex w-[84%] flex-wrap justify-around">
            <div className="flex min-h-96 w-[24rem] items-center justify-center overflow-hidden rounded-md border-2 border-slate-500/50">
              <img
                className="h-[100%] w-[110%]"
                src={productData.imageLink}
              ></img>
            </div>

            <div className="flex w-[45%] flex-col flex-wrap items-center gap-4">
              <h1 className="text-3xl font-bold">{productData.name}</h1>
              <h1 className="text-2xl">{`$${productData.price}`}</h1>
              <div className="flex w-[80%] justify-center">
                <h1 className="mr-3">Tag: </h1>
                <h1 className="rounded-lg bg-gray-200 px-5 py-1 text-sm font-semibold">
                  {productData.tag}
                </h1>
              </div>

              <p className="w-[90%]">{productData.description}</p>

              <HStack w={"12rem"}>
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

          <div className="mx-auto mb-20 w-[70%] p-2">
            <h1 className="mb-2 text-2xl font-semibold">Write a review</h1>

            <textarea
              className="block w-full border p-2"
              placeholder="Write your review here"
              rows={"7"}
              value={review}
              onChange={(e) => setReview(e.target.value)}
            ></textarea>
            <div className="mt-5 flex flex-wrap items-center justify-between">
              <div className="flex items-center justify-center">
                {stars.map((id) => (
                  <FaStar
                    key={id}
                    fontSize={"3.5rem"}
                    color={`${id <= starRating ? "#FFEA00" : id <= hoverNum ? "#FEF3C7" : "#CBCBCB"}`}
                    onMouseEnter={() => setHoverNum(id)}
                    onClick={() => setStarRating(id)}
                  />
                ))}
              </div>
              <div>
                <button
                  className="mr-3 rounded-lg bg-slate-300 px-6 py-3 text-lg"
                  onClick={submitReview}
                >
                  Submit Review
                </button>
                <input
                  type="checkbox"
                  name="isAnonymous"
                  className="mr-1"
                  checked={anonymous}
                  onChange={() => setAnonymous((prev) => !prev)}
                ></input>
                <label htmlFor="isAnonymous">Anonymous?</label>
              </div>
            </div>
          </div>

          <div className="mx-auto mb-20 flex w-[80%] flex-col items-center md:flex-row md:items-start">
            <div className="flex w-[20rem] flex-col flex-wrap">
              <h1 className="mx-auto mb-3 text-xl font-medium">
                Customer Average Ratings
              </h1>
              <div className="my-3 flex flex-col flex-wrap items-center justify-evenly">
                <div className="mb-3 flex">
                  {stars.map((id) => (
                    <FaStar
                      key={id}
                      fontSize={"1.4rem"}
                      color={`${id <= averageRating ? "#FFEA00" : "#CBCBCB"}`}
                    />
                  ))}
                </div>
                <h1>{`${averageRating.toFixed(2)} out of 5 stars (${commentAmt})`}</h1>
              </div>
            </div>
            <div className="flex min-w-[20rem] flex-1 flex-col">
              <h1 className="text-2xl font-medium">Customer Reviews</h1>

              <div className="mt-3 flex flex-col gap-10">
                {commentsData && commentsData.length > 0 ? (
                  commentsData.map((review) => (
                    <CustomerReviews key={review._id} reviewData={review} />
                  ))
                ) : (
                  <p>There are no reviews for this product yet</p>
                )}
              </div>

              {commentsLimit < commentAmt ? (
                <button
                  className="mx-auto mt-4 w-fit rounded-lg border border-slate-500 p-2 text-sm hover:cursor-pointer hover:bg-slate-400"
                  onClick={() => setCommentsLimit((prev) => prev + 5)}
                >
                  Show More
                </button>
              ) : (
                ""
              )}
            </div>
          </div>
        </>
      )}
    </>
  );
}
