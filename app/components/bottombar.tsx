"use client";

import { useState } from "react";
import { useCart } from "./CartContext";
import OrderModal from "./OrderModal";

const BottomBar = () => {
  const { wishlist, cartTotal, totalQuantity } = useCart();
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  if (totalQuantity === 0 && wishlist.length === 0) return null;

  return (
    <>
      {isOrderOpen ? (
        <OrderModal onClose={() => setIsOrderOpen(false)} />
      ) : null}
      <div
        onClick={() => setIsOrderOpen(true)}
        className="fixed bottom-0 left-0 w-full h-14 bg-orange-500 text-white flex items-center justify-between px-6 cursor-pointer"
      >
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-2 px-3 py-1 text-sm">
            <svg
              width="16"
              height="16"
              viewBox="0 0 20 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M3.2 0.4C3.38885 0.148194 3.68524 0 4 0H16C16.3148 0 16.6111 0.148194 16.8 0.4L19.7939 4.39188C19.9232 4.56038 20 4.77122 20 5V19C20 19.7957 19.6839 20.5587 19.1213 21.1213C18.5587 21.6839 17.7957 22 17 22H3C2.20435 22 1.44129 21.6839 0.87868 21.1213C0.31607 20.5587 0 19.7957 0 19V5C0 4.77123 0.0768168 4.56041 0.206063 4.39192L3.2 0.4ZM15.5 2L17 4H3L4.5 2H15.5ZM2 19V6H18V19C18 19.2652 17.8946 19.5196 17.7071 19.7071C17.5196 19.8946 17.2652 20 17 20H3C2.73478 20 2.48043 19.8946 2.29289 19.7071C2.10536 19.5196 2 19.2652 2 19ZM7 9C7 8.44771 6.55228 8 6 8C5.44772 8 5 8.44771 5 9C5 10.3261 5.52678 11.5979 6.46447 12.5355C7.40215 13.4732 8.67392 14 10 14C11.3261 14 12.5979 13.4732 13.5355 12.5355C14.4732 11.5979 15 10.3261 15 9C15 8.44771 14.5523 8 14 8C13.4477 8 13 8.44771 13 9C13 9.79565 12.6839 10.5587 12.1213 11.1213C11.5587 11.6839 10.7956 12 10 12C9.20435 12 8.44129 11.6839 7.87868 11.1213C7.31607 10.5587 7 9.79565 7 9Z"
                fill="white"
              />
            </svg>
            <span>{totalQuantity} Cart</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 text-sm">
            <svg
              width="16"
              height="16"
              viewBox="0 0 23 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20.2913 2.61183C19.7805 2.10083 19.1741 1.69547 18.5066 1.41891C17.8392 1.14235 17.1238 1 16.4013 1C15.6788 1 14.9634 1.14235 14.2959 1.41891C13.6285 1.69547 13.022 2.10083 12.5113 2.61183L11.4513 3.67183L10.3913 2.61183C9.3596 1.58013 7.96032 1.00053 6.50129 1.00053C5.04226 1.00053 3.64298 1.58013 2.61129 2.61183C1.5796 3.64352 1 5.04279 1 6.50183C1 7.96086 1.5796 9.36013 2.61129 10.3918L3.67129 11.4518L11.4513 19.2318L19.2313 11.4518L20.2913 10.3918C20.8023 9.88107 21.2076 9.27464 21.4842 8.60718C21.7608 7.93972 21.9031 7.22431 21.9031 6.50183C21.9031 5.77934 21.7608 5.06393 21.4842 4.39647C21.2076 3.72901 20.8023 3.12258 20.2913 2.61183Z"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{wishlist.length} Wish list</span>
          </div>
        </div>
        <div className="text-sm font-semibold">${cartTotal.toFixed(2)}</div>
      </div>
    </>
  );
};

export default BottomBar;
