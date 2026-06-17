"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "./CartContext";

export default function OrderModal({ onClose }: { onClose: () => void }) {
  const { cart, cartTotal } = useCart();

  const [isEditing, setIsEditing] = useState(false);
  const [address, setAddress] = useState({
    name: "Wade John Smith",
    line1: "New Zealand - 2nd Cross",
    line2: "Cross raod - Po 25698",
    country: "United States",
  });

  const [tempAddress, setTempAddress] = useState({ ...address });

  const gst = cartTotal * 0.125;
  const sgst = cartTotal * 0.0125;
  const discount = cartTotal * 0.075;

  const handleEditToggle = () => {
    if (isEditing) {
      setAddress({ ...tempAddress });
    } else {
      setTempAddress({ ...address });
    }
    setIsEditing(!isEditing);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-[1px]">
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-[22px] bg-white p-6 shadow-[0_25px_60px_rgba(0,0,0,0.15)] md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-5 top-5 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="grid gap-6 md:grid-cols-[1.6fr_1fr]">
          <div className="flex flex-col gap-5">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="mb-4 text-sm font-semibold text-gray-800">
                Cart Details
              </h2>

              <div className="max-h-70 overflow-y-auto pr-1 space-y-4">
                {cart.length > 0 ? (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
                    >
                      <div className="relative h-16 w-16 shrink-0 rounded-xl bg-gray-50 border border-gray-100">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover rounded-xl"
                        />
                        <div className="absolute -bottom-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#dfb17b] text-[11px] font-medium text-white shadow-sm">
                          {item.quantity}
                        </div>
                      </div>

                      <div className="flex flex-1 justify-between items-start">
                        <div>
                          <h3 className="text-xs font-semibold text-gray-800">
                            {item.title}
                          </h3>
                          <p className="text-[11px] text-gray-400 mt-0.5">
                            {item.category}
                          </p>
                          <p className="text-[10px] text-gray-400 mt-0.5">
                            Organic Cotton, Fair Trade quality
                          </p>

                          <div className="mt-1 flex items-center gap-0.5 text-orange-400">
                            <span>★</span>
                            <span>★</span>
                            <span>★</span>
                            <span className="text-gray-200">★</span>
                            <span className="text-gray-200">★</span>
                          </div>
                        </div>

                        <span className="text-xs font-bold text-gray-800">
                          {(item.price * item.quantity).toFixed(0)}$
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-8 text-center text-xs text-gray-400 border border-dashed border-gray-200 rounded-xl">
                    Your cart is empty
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-800">
                  Delivery Information
                </h3>
                <button
                  onClick={handleEditToggle}
                  className={`rounded-full border px-4 py-1 text-[11px] font-medium transition-colors ${
                    isEditing
                      ? "border-green-200 bg-green-50 text-green-600 hover:bg-green-100"
                      : "border-orange-200 text-orange-500 hover:bg-orange-50"
                  }`}
                >
                  {isEditing ? "Save" : "Edit"}
                </button>
              </div>

              {isEditing ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={tempAddress.name}
                    onChange={(e) =>
                      setTempAddress({ ...tempAddress, name: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-800 focus:border-orange-400 focus:outline-none transition-colors"
                    placeholder="Full Name"
                  />
                  <input
                    type="text"
                    value={tempAddress.line1}
                    onChange={(e) =>
                      setTempAddress({ ...tempAddress, line1: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-800 focus:border-orange-400 focus:outline-none transition-colors"
                    placeholder="Address Line 1"
                  />
                  <input
                    type="text"
                    value={tempAddress.line2}
                    onChange={(e) =>
                      setTempAddress({ ...tempAddress, line2: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-800 focus:border-orange-400 focus:outline-none transition-colors"
                    placeholder="Address Line 2 / P.O Box"
                  />
                  <input
                    type="text"
                    value={tempAddress.country}
                    onChange={(e) =>
                      setTempAddress({
                        ...tempAddress,
                        country: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-200 px-3 py-1.5 text-xs text-gray-800 focus:border-orange-400 focus:outline-none transition-colors"
                    placeholder="Country"
                  />
                </div>
              ) : (
                <div className="text-xs text-gray-500 space-y-1">
                  <p className="font-semibold text-gray-800 mb-1">
                    {address.name}
                  </p>
                  <p>{address.line1}</p>
                  <div className="pt-2">
                    <p>{address.line2}</p>
                    <p>{address.country}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden flex flex-col h-full">
              <div className="p-5 flex-1">
                <h3 className="mb-4 text-sm font-semibold text-gray-800">
                  Order Summary
                </h3>

                <div className="space-y-3.5 text-xs text-gray-500">
                  <div className="flex justify-between">
                    <span>Products added</span>
                    <span className="font-medium text-gray-800">
                      {cart.length}
                    </span>
                  </div>

                  <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                      <span>GST</span>
                      <span className="text-[10px] text-gray-400">1.25%</span>
                    </div>
                    <span className="font-medium text-gray-800">
                      {gst.toFixed(2)}$
                    </span>
                  </div>

                  <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                      <span>S-GST</span>
                      <span className="text-[10px] text-gray-400">1.25%</span>
                    </div>
                    <span className="font-medium text-gray-800">
                      {sgst.toFixed(2)}$
                    </span>
                  </div>

                  <div className="border-t border-gray-100 pt-3.5">
                    <div className="flex justify-between font-semibold text-gray-800">
                      <span>
                        Total Cart Value{" "}
                        <span className="text-[11px] text-gray-400 font-normal">
                          (in $)
                        </span>
                      </span>
                      <span>{cartTotal.toFixed(0)}$</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                      <span>
                        Discount{" "}
                        <span className="text-[11px] text-gray-400 font-normal">
                          (in %)
                        </span>
                      </span>
                      <span className="text-[10px] text-gray-400">7.5%</span>
                    </div>
                    <span className="font-medium text-gray-800">
                      {discount.toFixed(2)}$
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50/80 p-5 border-t border-gray-100 space-y-4">
                <div className="flex gap-3 items-start">
                  <svg
                    width="24"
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

                  <div>
                    <p className="text-xs font-semibold text-gray-800">
                      Delivery limit
                    </p>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      Free delivery within 50 km.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <svg
                    width="24"
                    height="24"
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

                  <div>
                    <p className="text-xs font-semibold text-gray-800">
                      Return Policy
                    </p>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      With-in 5days of product delivery.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
