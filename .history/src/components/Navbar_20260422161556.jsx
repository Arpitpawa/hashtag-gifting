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
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">

        {/* Announcement */}
        <AnnouncementBar />

        {/* NAVBAR */}
        <div className="container-custom flex items-center justify-between py-3">

          {/* LEFT - MOBILE MENU */}
          <button className="lg:hidden" onClick={() => setMenuOpen(true)}>
            <Menu size={22}/>
          </button>

          {/* LOGO */}
          <h1 className="text-lg md:text-xl font-semibold tracking-wide whitespace-nowrap">
            #Tag<span className="text-[var(--red)]">Gifting</span>
          </h1>

          {/* CENTER MENU (CHUMBAK STYLE) */}
          <div className="hidden lg:flex justify-center flex-1">

            <nav className="flex items-center gap-8 text-[12px] font-medium text-gray-600 whitespace-nowrap">

              {/* Birthday */}
              <div className="group relative">
                <button className="flex items-center gap-1">
                  Birthday Gifts <ChevronDown size={12}/>
                </button>

                <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[700px] bg-white shadow-xl rounded-xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">

                  <div className="grid grid-cols-3 gap-6 text-[12px]">

                    <div>
                      <h4 className="text-black font-medium mb-2">For Her</h4>
                      <ul className="space-y-1 text-gray-500">
                        <li>Romantic Gifts</li>
                        <li>Jewellery</li>
                        <li>Custom Gifts</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-black font-medium mb-2">Photo Gifts</h4>
                      <ul className="space-y-1 text-gray-500">
                        <li>Photo Frames</li>
                        <li>Memory Boxes</li>
                        <li>Scrapbooks</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-black font-medium mb-2">Popular</h4>
                      <ul className="space-y-1 text-gray-500">
                        <li>Spotify Frame</li>
                        <li>LED Frame</li>
                        <li>Keychains</li>
                      </ul>
                    </div>

                  </div>

                </div>
              </div>

              {/* Anniversary */}
              <div className="group relative">
                <button className="flex items-center gap-1">
                  Anniversary Gifts <ChevronDown size={12}/>
                </button>

                <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[550px] bg-white shadow-xl rounded-xl p-6 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">

                  <div className="grid grid-cols-2 gap-6 text-[12px]">

                    <div>
                      <h4 className="font-medium mb-2">Romantic</h4>
                      <ul className="space-y-1 text-gray-500">
                        <li>Couple Frames</li>
                        <li>Love Journals</li>
                        <li>Custom Gifts</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Popular</h4>
                      <ul className="space-y-1 text-gray-500">
                        <li>Wallet Cards</li>
                        <li>Photo Frames</li>
                        <li>Memory Boxes</li>
                      </ul>
                    </div>

                  </div>

                </div>
              </div>

              <div>Gifts by Relationship</div>
              <div>Gifts by Type</div>
              <div>Style Your Own Gifts</div>

            </nav>

          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">

            {/* SEARCH BAR */}
            <div
              className="hidden md:flex items-center gap-2 border border-gray-300 rounded-full px-4 py-1.5 text-xs text-gray-500 cursor-pointer hover:border-gray-400 transition"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={14}/>
              <span>Search</span>
            </div>

            <User size={18} className="cursor-pointer text-gray-600 hover:text-black"/>
            <Heart size={18} className="cursor-pointer text-gray-600 hover:text-black"/>

            <ShoppingBag
              size={18}
              className="cursor-pointer text-gray-600 hover:text-black"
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
            />

            <div className="relative w-[80%] max-w-sm bg-white h-full p-6 animate-slideInLeft">

              <div className="flex justify-between items-center mb-6">
                <h2 className="font-medium text-lg">Menu</h2>
                <button onClick={() => setMenuOpen(false)}>
                  <X size={22}/>
                </button>
              </div>

              <div className="space-y-4 text-sm text-gray-600">
                <div>Birthday Gifts</div>
                <div>Anniversary Gifts</div>
                <div>Gifts by Relationship</div>
                <div>Gifts by Type</div>
                <div>Style Your Own Gifts</div>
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