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
        <div className="flex items-center justify-between px-8 lg:px-16 py-2.5">

  {/* LEFT */}
  <div className="flex items-center gap-4">
    <button className="lg:hidden" onClick={() => setMenuOpen(true)}>
      <Menu size={20}/>
    </button>

    <h1
      className="text-[17px] font-normal tracking-wide text-gray-800"
      style={{ fontFamily: "Playfair Display, serif" }}
    >
      #Tag<span className="text-[var(--red)]">Gifting</span>
    </h1>
  </div>

  {/* CENTER MENU */}
  <nav className="hidden lg:flex items-center gap-12 text-[12.5px] text-gray-600">

    <div className="group relative">
      <button className="flex items-center gap-1">
        Birthday Gifts <ChevronDown size={12}/>
      </button>
      {/* keep your dropdown same */}
    </div>

    <div className="group relative">
      <button className="flex items-center gap-1">
        Anniversary Gifts <ChevronDown size={12}/>
      </button>
    </div>

    <a>Gifts by Relationship</a>
    <a>Gifts by Type</a>
    <a>Style Your Own Gifts</a>

  </nav>

  {/* RIGHT */}
  <div className="flex items-center gap-4">

    {/* SEARCH (lighter like Chumbak) */}
    <div className="hidden lg:flex items-center border border-gray-200 px-3 py-1 rounded w-[200px] bg-gray-50">

      <Search size={14} className="text-gray-400 mr-2"/>

      <input
        type="text"
        placeholder="Search"
        className="outline-none text-[12px] bg-transparent w-full"
      />
    </div>

    <User size={17} className="text-gray-600"/>
    <Heart size={17} className="text-gray-600"/>
    <ShoppingBag size={17} className="text-gray-600" onClick={() => setCartOpen(true)}/>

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