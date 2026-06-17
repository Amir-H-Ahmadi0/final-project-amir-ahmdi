"use client";

import Image from "next/image";
import { useState } from "react";
import { useCart } from "./CartContext";

type ProductType = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

export default function ProductModal({
  product,
  onClose,
}: {
  product: ProductType;
  onClose: () => void;
}) {
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("M");

  const total = quantity * product.price;

  const handleAddToCart = () => {
    addToCart(
      {
        id: product.id,
        title: product.title,
        image: product.image,
        category: product.category,
        price: product.price,
      },
      quantity,
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/20" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute right-2 top-2 
         h-[98%] w-75 bg-white shadow-2xl flex flex-col rounded-2xl"
      >
        <div className="relative p-4">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-gray-500"
          >
            ✕
          </button>

          <div className="h-[130px] w-[130px] overflow-hidden rounded-xl bg-gray-100">
            <Image
              src={product.image}
              alt={product.title}
              width={130}
              height={130}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1 px-4 flex flex-col">
          <div>
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xs font-semibold text-gray-900">
                  {product.title}
                </h3>

                <p className="mt-1 text-xs font-medium">100% Cotton</p>

                <p className="mt-1 text-[10px] text-gray-400">
                  Organic Cotton, Fair Trade quality
                </p>
              </div>

              <span className="text-lg font-medium">${product.price}</span>
            </div>

            <div className="mt-3 flex gap-1 text-amber-400">{"★★★★★"}</div>

            <div className="flex mt-4 h-7.5 w-26.25 overflow-hidden rounded-[10px] border border-[#D9D9D9] bg-white">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex w-7.5 items-center justify-center border-r border-[#D9D9D9]"
              >
                <div className="flex h-4 w-4 items-center justify-center rounded-full border border-[#A3A3A3] text-[10px] text-[#A3A3A3]">
                  −
                </div>
              </button>

              <div className="flex flex-1 items-center justify-center border-r border-[#D9D9D9] text-[12px] font-semibold text-[#666]">
                {String(quantity).padStart(2, "0")}
              </div>

              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="flex w-7.5 items-center justify-center"
              >
                <div className="flex h-4 w-4 items-center justify-center rounded-full border border-pink-500 text-[10px] text-pink-500">
                  +
                </div>
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {["S", "M", "L", "XL", "XXL"].map((item) => (
                <button
                  key={item}
                  onClick={() => setSize(item)}
                  className={`h-6 rounded border px-2 text-[10px]
                    ${
                      size === item
                        ? "border-orange-500 bg-orange-500 text-white"
                        : "border-orange-300 text-orange-500"
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1" />

          <div className="space-y-6 pb-4">
            <div className="flex gap-3">
              <div className="mt-1">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M1 0C0.447715 0 0 0.447715 0 1V14C0 14.5523 0.447715 15 1 15H2.33682C2.12085 15.4546 2 15.9632 2 16.5C2 18.433 3.567 20 5.5 20C7.433 20 9 18.433 9 16.5C9 15.9632 8.87915 15.4546 8.66318 15H15.3368C15.1208 15.4546 15 15.9632 15 16.5C15 18.433 16.567 20 18.5 20C20.433 20 22 18.433 22 16.5C22 15.9632 21.8792 15.4546 21.6632 15H23C23.5523 15 24 14.5523 24 14V9C24 8.73478 23.8946 8.48043 23.7071 8.29289L20.7071 5.29289C20.5196 5.10536 20.2652 5 20 5H17V1C17 0.447715 16.5523 0 16 0H1ZM18.5 13H22V9.41421L19.5858 7H17V13H18.5ZM18.5 15C17.6716 15 17 15.6716 17 16.5C17 17.3284 17.6716 18 18.5 18C19.3284 18 20 17.3284 20 16.5C20 15.6716 19.3284 15 18.5 15ZM4 16.5C4 15.6716 4.67157 15 5.5 15C6.32843 15 7 15.6716 7 16.5C7 17.3284 6.32843 18 5.5 18C4.67157 18 4 17.3284 4 16.5ZM15 13H5.5H2V2H15V6V13Z"
                    fill="black"
                    fill-opacity="0.5"
                  />
                </svg>
              </div>

              <div>
                <h4 className="text-xs font-medium">Delivery limit</h4>

                <p className="text-[10px] text-gray-400">
                  Free delivery within 50 km&apos;s.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="mt-1">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M1.70711 0.292893C1.31658 -0.0976311 0.683417 -0.0976311 0.292893 0.292893C-0.0976311 0.683417 -0.0976311 1.31658 0.292893 1.70711L3.11678 4.531C3.04167 4.67237 3 4.83265 3 5V12C3 15.4464 5.28175 18.2003 7.3415 20.0026C8.39238 20.9221 9.43854 21.6408 10.22 22.1292C10.6118 22.3741 10.9397 22.5627 11.1719 22.6913C11.2881 22.7556 11.3806 22.805 11.4453 22.839C11.4777 22.856 11.5032 22.8692 11.5212 22.8784L11.5427 22.8894L11.5492 22.8926L11.5514 22.8937L11.5522 22.8941C11.5525 22.8943 11.5528 22.8944 12 22L11.5528 22.8944C11.8412 23.0386 12.1815 23.0349 12.4667 22.8844C14.3771 21.8764 16.1212 20.5844 17.6401 19.0544L22.2929 23.7071C22.6834 24.0976 23.3166 24.0976 23.7071 23.7071C24.0976 23.3166 24.0976 22.6834 23.7071 22.2929L18.3329 16.9187C18.3295 16.9152 18.326 16.9118 18.3226 16.9083L5.45315 4.03894C5.44296 4.02829 5.43255 4.01788 5.42194 4.00773L1.70711 0.292893ZM5 6.41421V12C5 14.5536 6.71825 16.7997 8.6585 18.4974C9.60762 19.3279 10.5615 19.9842 11.28 20.4332C11.5626 20.6098 11.8071 20.7534 11.9985 20.8619C13.5501 19.9879 14.9727 18.9035 16.2259 17.6401L5 6.41421ZM11.6503 1.06318C11.8763 0.978771 12.1253 0.978944 12.3512 1.06367L20.3512 4.06367C20.7415 4.21003 21.0001 4.58316 21.0001 5V12V12.0066H21.0001C20.9949 12.7832 20.8754 13.5548 20.6451 14.2964C20.4814 14.8239 19.9211 15.1188 19.3936 14.9551C18.8662 14.7913 18.5713 14.231 18.735 13.7036C18.9067 13.1507 18.996 12.5755 19.0001 11.9966V5.693L11.9993 3.06772L9.18991 4.11682C8.67252 4.31002 8.09647 4.04721 7.90327 3.52982C7.71007 3.01243 7.97288 2.43639 8.49026 2.24318L11.6503 1.06318Z"
                    fill="black"
                    fill-opacity="0.5"
                  />
                </svg>
              </div>

              <div>
                <h4 className="text-xs font-medium">Return Policy</h4>

                <p className="text-[10px] text-gray-400">
                  Within 5 days of product delivery.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                className="rounded-full border border-orange-400 px-4 py-1 text-[11px] text-orange-500"
              >
                Add to cart
              </button>

              <button onClick={onClose} className="text-[11px] text-gray-500">
                Cancel
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span>
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 23"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M1 0C0.447715 0 0 0.447715 0 1C0 1.55228 0.447715 2 1 2H4.18032L5.01195 6.15508C5.01638 6.18353 5.02201 6.21159 5.02879 6.2392L6.69916 14.5848L6.69933 14.5857C6.83664 15.2759 7.21225 15.8959 7.76048 16.3373C8.3062 16.7766 8.98837 17.011 9.68864 17H19.3914C20.0916 17.011 20.7738 16.7766 21.3195 16.3373C21.868 15.8958 22.2437 15.2754 22.3808 14.5848L22.3809 14.5848L22.3823 14.5773L23.9823 6.18733C24.0381 5.89458 23.9605 5.59218 23.7705 5.36256C23.5805 5.13293 23.298 5 23 5H6.82043L5.98055 0.803743C5.88701 0.336385 5.47663 0 5 0H1ZM8.66055 14.1937L7.22073 7H21.7913L20.4185 14.1984C20.3723 14.4273 20.2474 14.6328 20.0654 14.7793C19.8826 14.9265 19.6538 15.0047 19.4192 15.0002L19.4 15H9.68L9.66084 15.0002C9.42619 15.0047 9.19743 14.9265 9.01461 14.7793C8.83179 14.6322 8.70656 14.4254 8.66084 14.1952L8.66055 14.1937ZM7 21C7 19.8954 7.89543 19 9 19C10.1046 19 11 19.8954 11 21C11 22.1046 10.1046 23 9 23C7.89543 23 7 22.1046 7 21ZM18 21C18 19.8954 18.8954 19 20 19C21.1046 19 22 19.8954 22 21C22 22.1046 21.1046 23 20 23C18.8954 23 18 22.1046 18 21Z"
                    fill="black"
                    fill-opacity="0.5"
                  />
                </svg>
              </span>

              <span className="font-medium">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
