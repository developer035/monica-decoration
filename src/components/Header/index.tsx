"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import CustomSelect from "./CustomSelect";
import { menuData } from "./menuData";
import Dropdown from "./Dropdown";
import { useAppSelector } from "@/redux/store";
import { useSelector } from "react-redux";
import { selectTotalPrice } from "@/redux/features/cart-slice";
import { useCartModalContext } from "@/app/context/CartSidebarModalContext";

const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [stickyMenu, setStickyMenu] = useState(false);
  const { openCartModal } = useCartModalContext();

  const product = useAppSelector((state) => state.cartReducer.items);
  const totalPrice = useSelector(selectTotalPrice);

  const handleOpenCartModal = () => {
    openCartModal();
  };

  useEffect(() => {
    const handleStickyMenu = () => {
      setStickyMenu(window.scrollY >= 24);
    };

    handleStickyMenu();
    window.addEventListener("scroll", handleStickyMenu);

    return () => window.removeEventListener("scroll", handleStickyMenu);
  }, []);

  const options = [
    { label: "All Collections", value: "0" },
    { label: "Home Decor", value: "1" },
    { label: "Women’s Clothing", value: "2" },
    { label: "Festive Specials", value: "3" },
    { label: "Wedding Season", value: "4" },
    { label: "Navratri Edit", value: "5" },
    { label: "Raksha Bandhan", value: "6" },
    { label: "Diwali Gifts", value: "7" },
  ];

  return (
    <header
      className={`fixed left-0 top-0 w-full z-9999 transition-all duration-300 ${
        stickyMenu
          ? "border-b border-sandalwood bg-white/90 shadow-2 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1170px] mx-auto px-4 sm:px-8 xl:px-0">
        <div className="flex flex-col gap-4 py-4 lg:gap-5 lg:py-5">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="group flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-maroon text-white shadow-2">
                M
              </span>
              <span>
                <span className="block font-display text-2xl leading-none text-dark">
                  Monica Decoration
                </span>
                <span className="block text-[11px] uppercase tracking-[0.28em] text-dark-4">
                  Indian boutique luxury
                </span>
              </span>
            </Link>

            <div className="hidden flex-1 lg:block lg:max-w-[620px]">
              <form className="rounded-full border border-sandalwood bg-white/90 p-1.5 shadow-2 backdrop-blur">
                <div className="flex items-center gap-1.5">
                  <CustomSelect options={options} />
                  <div className="relative flex-1">
                    <input
                      onChange={(e) => setSearchQuery(e.target.value)}
                      value={searchQuery}
                      type="search"
                      name="search"
                      id="search"
                      placeholder="Search home decor, ethnic wear, festive gifts..."
                      autoComplete="off"
                      className="custom-search h-11 w-full rounded-full border-0 bg-transparent px-4 pr-12 outline-none placeholder:text-dark-4"
                    />
                    <button
                      id="search-btn"
                      aria-label="Search"
                      className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full bg-saffron px-3 py-2 text-white transition hover:bg-terracotta"
                    >
                      <svg className="fill-current" width="16" height="16" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.2687 15.6656L12.6281 11.8969C14.5406 9.28123 14.3437 5.5406 11.9531 3.1781C10.6875 1.91248 8.99995 1.20935 7.19995 1.20935C5.39995 1.20935 3.71245 1.91248 2.44683 3.1781C-0.168799 5.79373 -0.168799 10.0687 2.44683 12.6844C3.71245 13.95 5.39995 14.6531 7.19995 14.6531C8.91558 14.6531 10.5187 14.0062 11.7843 12.8531L16.4812 16.65C16.5937 16.7344 16.7343 16.7906 16.875 16.7906C17.0718 16.7906 17.2406 16.7062 17.3531 16.5656C17.5781 16.2844 17.55 15.8906 17.2687 15.6656ZM7.19995 13.3875C5.73745 13.3875 4.38745 12.825 3.34683 11.7844C1.20933 9.64685 1.20933 6.18748 3.34683 4.0781C4.38745 3.03748 5.73745 2.47498 7.19995 2.47498C8.66245 2.47498 10.0125 3.03748 11.0531 4.0781C13.1906 6.2156 13.1906 9.67498 11.0531 11.7844C10.0406 12.825 8.66245 13.3875 7.19995 13.3875Z" fill="" />
                      </svg>
                    </button>
                  </div>
                </div>
              </form>
            </div>

            <div className="hidden items-center gap-3 lg:flex">
              <Link href="/signin" className="rounded-full border border-sandalwood bg-white px-4 py-2.5 text-sm font-medium text-dark transition hover:border-saffron hover:text-saffron">
                Sign in
              </Link>
              <button onClick={handleOpenCartModal} className="inline-flex items-center gap-3 rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white shadow-2 transition hover:bg-walnut">
                <span className="relative inline-flex items-center justify-center">
                  Cart
                  <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-saffron px-1 text-[11px] font-bold text-white">
                    {product.length}
                  </span>
                </span>
                <span>₹{totalPrice}</span>
              </button>
            </div>

            <button
              id="Toggle"
              aria-label="Toggler"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sandalwood bg-white shadow-1 lg:hidden"
              onClick={() => setNavigationOpen(!navigationOpen)}
            >
              <span className="relative block h-4 w-5">
                <span className={`absolute left-0 top-0 h-0.5 w-full rounded-full bg-dark transition ${navigationOpen ? "translate-y-2 rotate-45" : ""}`} />
                <span className={`absolute left-0 top-2 h-0.5 w-full rounded-full bg-dark transition ${navigationOpen ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 top-4 h-0.5 w-full rounded-full bg-dark transition ${navigationOpen ? "-translate-y-2 -rotate-45" : ""}`} />
              </span>
            </button>
          </div>

          <div className="hidden lg:block">
            <div className="flex items-center justify-between gap-5 rounded-full border border-sandalwood bg-white/80 px-5 py-2.5 shadow-1 backdrop-blur">
              <nav>
                <ul className="flex items-center gap-7">
                  {menuData.map((menuItem, i) =>
                    menuItem.submenu ? (
                      <Dropdown key={i} menuItem={menuItem} stickyMenu={stickyMenu} />
                    ) : (
                      <li key={i} className="group relative">
                        <Link
                          href={menuItem.path}
                          className={`text-sm font-semibold text-dark transition hover:text-saffron ${stickyMenu ? "py-1" : "py-2"}`}
                        >
                          {menuItem.title}
                        </Link>
                      </li>
                    )
                  )}
                </ul>
              </nav>

              <Link href="https://wa.me/919999999999?text=Hi%20Monica%20Decoration%2C%20I%20need%20help%20with%20an%20order." target="_blank" rel="noreferrer" className="rounded-full bg-saffron px-4 py-2 text-sm font-semibold text-white transition hover:bg-terracotta">
                WhatsApp order
              </Link>
            </div>
          </div>

          <div
            className={`lg:hidden ${navigationOpen ? "block" : "hidden"} rounded-[28px] border border-sandalwood bg-white p-4 shadow-3`}
          >
            <form className="mb-4 rounded-2xl border border-sandalwood bg-cream p-1.5 shadow-1">
              <div className="flex items-center gap-1.5">
                <CustomSelect options={options} />
                <input
                  onChange={(e) => setSearchQuery(e.target.value)}
                  value={searchQuery}
                  type="search"
                  name="mobile-search"
                  id="mobile-search"
                  placeholder="Search Monica Decoration"
                  autoComplete="off"
                  className="custom-search h-11 w-full rounded-full border-0 bg-transparent px-4 outline-none placeholder:text-dark-4"
                />
              </div>
            </form>

            <nav>
              <ul className="flex flex-col gap-2">
                {menuData.map((menuItem, index) => (
                  <li key={index}>
                    <Link href={menuItem.path} className="flex items-center justify-between rounded-2xl border border-sandalwood px-4 py-3 text-sm font-semibold text-dark transition hover:border-saffron hover:text-saffron">
                      <span>{menuItem.title}</span>
                      <span className="text-xs uppercase tracking-[0.2em] text-dark-4">Explore</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <Link href="/signin" className="rounded-2xl border border-sandalwood bg-cream px-4 py-3 text-center text-sm font-semibold text-dark">Sign in</Link>
              <button onClick={handleOpenCartModal} className="rounded-2xl bg-maroon px-4 py-3 text-sm font-semibold text-white">Cart ({product.length})</button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
