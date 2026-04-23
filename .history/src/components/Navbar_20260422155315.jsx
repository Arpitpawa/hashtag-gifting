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
  ShoppingBag,
  ChevronDown
} from "lucide-react";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  return (
    <>
      <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">

        <AnnouncementBar />

        {/* NAVBAR */}
        <div className="flex items-center justify-between px-6 lg:px-12 py-3">

          {/* LEFT - LOGO */}
          <div className="flex items-center gap-4">
            <button className="lg:hidden" onClick={() => setMenuOpen(true)}>
              <Menu size={22}/>
            </button>

            <h1
              className="text-lg tracking-wide"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              #Tag<span className="text-[var(--red)]">Gifting</span>
            </h1>
          </div>


          {/* CENTER - MENU */}
          <nav className="hidden lg:flex items-center gap-10 text-[13px] font-medium text-gray-700">

            {/* Birthday */}
            <div className="group relative">
              <button className="flex items-center gap-1">
                Birthday Gifts <ChevronDown size={13}/>
              </button>

              <div className="absolute left-1/2 -translate-x-1/2 top-10 w-[650px] bg-white shadow-xl rounded-xl p-8 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">

                <div className="grid grid-cols-3 gap-8 text-sm">

                  <div>
                    <h4 className="font-semibold mb-3">For Her</h4>
                    <ul className="space-y-2 text-gray-500">
                      <li className="hover:text-black">Romantic Gifts</li>
                      <li className="hover:text-black">Jewellery</li>
                      <li className="hover:text-black">Custom Gifts</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Photo Gifts</h4>
                    <ul className="space-y-2 text-gray-500">
                      <li className="hover:text-black">Photo Frames</li>
                      <li className="hover:text-black">Memory Boxes</li>
                      <li className="hover:text-black">Scrapbooks</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Popular</h4>
                    <ul className="space-y-2 text-gray-500">
                      <li className="hover:text-black">Spotify Frame</li>
                      <li className="hover:text-black">LED Frame</li>
                      <li className="hover:text-black">Keychains</li>
                    </ul>
                  </div>

                </div>

              </div>
            </div>

            {/* Anniversary */}
            <div className="group relative">
              <button className="flex items-center gap-1">
                Anniversary Gifts <ChevronDown size={13}/>
              </button>

              <div className="absolute left-1/2 -translate-x-1/2 top-10 w-[500px] bg-white shadow-xl rounded-xl p-8 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">

                <div className="grid grid-cols-2 gap-8 text-sm">

                  <div>
                    <h4 className="font-semibold mb-3">Romantic</h4>
                    <ul className="space-y-2 text-gray-500">
                      <li>Couple Frames</li>
                      <li>Love Journals</li>
                      <li>Custom Gifts</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Popular</h4>
                    <ul className="space-y-2 text-gray-500">
                      <li>Wallet Cards</li>
                      <li>Photo Frames</li>
                      <li>Memory Boxes</li>
                    </ul>
                  </div>

                </div>

              </div>
            </div>

            <a>Gifts by Relationship</a>
            <a>Gifts by Type</a>
            <a>Style Your Own Gifts</a>

          </nav>


          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">

            {/* SEARCH BAR (CHUMBAK STYLE) */}
            <div className="hidden lg:flex items-center border border-gray-300 px-3 py-1.5 rounded-md w-[220px]">

              <Search size={16} className="text-gray-400 mr-2"/>

              <input
                type="text"
                placeholder="Search for gifts"
                className="outline-none text-sm w-full"
              />
            </div>

            {/* ICONS */}
            <User size={18} className="cursor-pointer"/>
            <Heart size={18} className="cursor-pointer"/>
            <ShoppingBag size={18} className="cursor-pointer" onClick={() => setCartOpen(true)}/>

          </div>

        </div>


        {/* MOBILE MENU (UNCHANGED) */}
        {menuOpen && (
          <div className="fixed inset-0 z-50 flex">

            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMenuOpen(false)}></div>

            <div className="relative w-[80%] max-w-sm bg-white h-full p-6 overflow-y-auto animate-slideInLeft">

              <div className="flex justify-between items-center mb-6">
                <h2 className="font-semibold text-lg">Menu</h2>
                <button onClick={() => setMenuOpen(false)}>
                  <X size={22}/>
                </button>
              </div>

              {/* same mobile content */}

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