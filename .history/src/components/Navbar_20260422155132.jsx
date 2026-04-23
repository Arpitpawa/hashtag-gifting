import { useState } from "react";
import AnnouncementBar from "./AnnouncementBar";
import SearchOverlay from "./SearchOverlay";
import CartDrawer from "./CartDrawer";

import {
  Menu,
  X,
  Search,
  User,
  Heart,
  ShoppingBag
} from "lucide-react";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">

        <AnnouncementBar />

        {/* MAIN NAV */}
        <div className="container-custom flex items-center justify-between py-3">

          {/* LEFT - LOGO */}
          <div className="flex items-center gap-6">

            <button className="lg:hidden" onClick={() => setMenuOpen(true)}>
              <Menu size={22}/>
            </button>

            <h1 className="text-lg tracking-wide font-medium">
              #Tag<span className="text-[var(--red)]">Gifting</span>
            </h1>

          </div>

          {/* CENTER NAV (CHUMBAK STYLE) */}
          <nav className="hidden lg:flex items-center gap-6 text-[13px] text-gray-700 font-light">

            <a className="hover:text-black">Sale</a>
            <a className="hover:text-black">Gift Store</a>
            <a className="hover:text-black">Home & Decor</a>
            <a className="hover:text-black">Bags & Travel</a>
            <a className="hover:text-black">Watches</a>
            <a className="hover:text-black">Collections</a>
            <a className="hover:text-black">New Arrivals</a>

          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">

            {/* SEARCH BAR (IMPORTANT CHANGE) */}
            <div className="hidden lg:flex items-center border border-gray-300 px-3 py-1.5 rounded-sm text-sm w-[220px]">

              <Search size={14} className="text-gray-500 mr-2"/>

              <input
                type="text"
                placeholder="Search for gifts"
                className="outline-none w-full text-[12px]"
              />

            </div>

            {/* ICONS */}
            <User size={18} className="cursor-pointer text-gray-700"/>
            <Heart size={18} className="cursor-pointer text-gray-700"/>

            <ShoppingBag
              size={18}
              className="cursor-pointer text-gray-700"
              onClick={() => setCartOpen(true)}
            />

          </div>

        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="fixed inset-0 z-50 flex">

            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setMenuOpen(false)}
            ></div>

            <div className="relative w-[75%] max-w-sm bg-white h-full p-6 animate-slideInLeft">

              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-medium">Menu</h2>
                <button onClick={() => setMenuOpen(false)}>
                  <X size={20}/>
                </button>
              </div>

              <div className="space-y-4 text-sm text-gray-700">

                <div>Sale</div>
                <div>Gift Store</div>
                <div>Home & Decor</div>
                <div>Bags & Travel</div>
                <div>Watches</div>
                <div>Collections</div>
                <div>New Arrivals</div>

              </div>

            </div>

          </div>
        )}

      </header>

      <SearchOverlay open={searchOpen} setOpen={setSearchOpen} />
      <CartDrawer open={cartOpen} setOpen={setCartOpen} />
    </>
  );
}

export default Navbar;