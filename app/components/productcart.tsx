"use client";

import Image from "next/image";
import Rating from "./rating";
import { useCart } from "./CartContext";

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
};

const ProductCard = ({
  product,
  onOpen,
}: {
  product: Product;
  onOpen: () => void;
}) => {
  const { addToCart, removeFromCart, toggleWishlist, inCart, inWishlist } =
    useCart();
  const isCart = inCart(product.id);
  const isWish = inWishlist(product.id);

  return (
    <div className="rounded-xl p-4">
      <div className="relative group overflow-hidden rounded-xl">
        <div onClick={onOpen} className="cursor-pointer">
          <Image
            src={product.image}
            alt={product.title}
            width={220}
            height={220}
            className="w-full h-64 object-contain"
          />
        </div>

        <div
          className={`absolute inset-0 pointer-events-none transition-all duration-300 ${
            isCart ? "bg-[#9DBA8A]/60" : "bg-black/0 group-hover:bg-black/30"
          }`}
        />

        <button
          onClick={(e) => {
            e.stopPropagation();
            if (isCart) {
              removeFromCart(product.id);
            } else {
              addToCart(
                {
                  id: product.id,
                  title: product.title,
                  image: product.image,
                  category: product.category,
                  price: product.price,
                },
                1,
              );
            }
          }}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white flex items-center justify-center transition-all duration-300 ${
            isCart
              ? "opacity-100 scale-100"
              : "opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100"
          }`}
        >
          {!isCart ? (
            <svg
              width="22"
              height="22"
              fill="none"
              stroke="black"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
              <path d="M1 1h4l2.68 13.39a1 1 0 0 0 1 .61h9.72a1 1 0 0 0 1-.76L23 6H6" />
            </svg>
          ) : (
            <svg
              width="24"
              height="24"
              fill="none"
              stroke="#75B84B"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path d="M20 6L9 17l-5-5" />
            </svg>
          )}
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            if (isCart) {
              removeFromCart(product.id);
            } else {
              toggleWishlist(product.id);
            }
          }}
          className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center shadow ${
            isCart ? "bg-red-500" : "bg-white"
          }`}
        >
          {isCart ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 6h18"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M10 11v6"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M14 11v6"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg
              width="42"
              height="42"
              viewBox="0 0 42 42"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="42" height="42" rx="21" fill="white" />
              <path
                d="M27.7663 15.3261C27.3753 14.9057 26.9111 14.5722 26.4002 14.3447C25.8893 14.1171 25.3417 14 24.7887 14C24.2357 14 23.6881 14.1171 23.1772 14.3447C22.6663 14.5722 22.2021 14.9057 21.8112 15.3261L20.9998 16.1982L20.1884 15.3261C19.3987 14.4773 18.3277 14.0004 17.2109 14.0004C16.0941 14.0004 15.023 14.4773 14.2333 15.3261C13.4436 16.1749 13 17.3262 13 18.5266C13 19.727 13.4436 20.8782 14.2333 21.727L15.0447 22.5991L20.9998 29L26.9549 22.5991L27.7663 21.727C28.1574 21.3068 28.4677 20.8079 28.6794 20.2587C28.891 19.7096 29 19.121 29 18.5266C29 17.9321 28.891 17.3435 28.6794 16.7944C28.4677 16.2453 28.1574 15.7463 27.7663 15.3261Z"
                stroke={isWish ? "#FF3B3B" : "black"}
                strokeOpacity={isWish ? "1" : "0.5"}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
          )}
        </button>
      </div>

      <div className="flex justify-between mt-4">
        <h3 className="text-sm font-medium w-[70%] line-clamp-2">
          {product.title}
        </h3>

        <span className="font-bold">${product.price}</span>
      </div>

      <p className="text-sm text-gray-500 mt-2">{product.category}</p>
      <Rating />
    </div>
  );
};

export default ProductCard;
