import Image from "next/image";

const Header = () => {
  return (
    <div className="sticky top-14 z-20 bg-[#F9F9F9]">
      <div className="w-[full] mx-auto h-20 flex items-center justify-between">
        <div className="flex items-center gap-7">
          <Image
            src="/logo.png"
            alt="logo"
            width={44}
            height={42}
            className="cursor-pointer"
          />
          <Image
            src="/minimal.png"
            alt="minimal"
            width={200}
            height={40}
            className="cursor-pointer"
          />
          <ul className="flex gap-7 text-sm">
            <li className="cursor-pointer">Categories</li>
            <li className="cursor-pointer">Deals</li>
            <li className="cursor-pointer">What’s New</li>
            <li className="cursor-pointer">Delivery</li>
          </ul>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-1 cursor-pointer">
            <svg
              width="16"
              height="18"
              viewBox="0 0 16 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 17V15.2222C15 14.2792 14.6313 13.3748 13.9749 12.708C13.3185 12.0412 12.4283 11.6666 11.5 11.6666H4.5C3.57174 11.6666 2.6815 12.0412 2.02513 12.708C1.36875 13.3748 1 14.2792 1 15.2222V17"
                stroke="black"
                strokeOpacity="0.75"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8 8.11111C9.933 8.11111 11.5 6.51923 11.5 4.55556C11.5 2.59188 9.933 1 8 1C6.067 1 4.5 2.59188 4.5 4.55556C4.5 6.51923 6.067 8.11111 8 8.11111Z"
                stroke="black"
                strokeOpacity="0.75"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Account</span>
          </div>
          <div className="cursor-pointer">Cart</div>
        </div>
      </div>
    </div>
  );
};

export default Header;
