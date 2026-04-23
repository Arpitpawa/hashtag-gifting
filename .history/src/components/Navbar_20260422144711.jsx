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
      <header className="w-full bg-white shadow-sm relative z-50">

        {/* Announcement Bar */}
        <AnnouncementBar />


        {/* Main Navbar */}

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Mobile Menu Button */}

          <button
            className="lg:hidden"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={24}/>
          </button>


          {/* Logo */}

          <h1 className="text-lg md:text-xl font-semibold tracking-wide">
            Hashtagifting
          </h1>



          {/* Desktop Navigation */}

          <nav className="hidden lg:flex gap-8 text-sm relative">

            {/* Birthday Mega Menu */}

            <div className="group">

              <button className="flex items-center gap-1 hover:text-purple-500">
                Birthday Gifts
                <ChevronDown size={14}/>
              </button>

              <div className="absolute left-0 top-8 w-[700px] bg-white shadow-xl rounded-xl p-8 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">

                <div className="grid grid-cols-3 gap-8">

                  <div>
                    <h4 className="font-semibold mb-3">For Her</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="hover:text-black cursor-pointer">Romantic Gifts</li>
                      <li className="hover:text-black cursor-pointer">Jewellery</li>
                      <li className="hover:text-black cursor-pointer">Custom Gifts</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Photo Gifts</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="hover:text-black cursor-pointer">Photo Frames</li>
                      <li className="hover:text-black cursor-pointer">Memory Boxes</li>
                      <li className="hover:text-black cursor-pointer">Scrapbooks</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Popular</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="hover:text-black cursor-pointer">Spotify Frame</li>
                      <li className="hover:text-black cursor-pointer">LED Frame</li>
                      <li className="hover:text-black cursor-pointer">Keychains</li>
                    </ul>
                  </div>

                </div>

              </div>

            </div>



            {/* Anniversary Mega Menu */}

            <div className="group">

              <button className="flex items-center gap-1 hover:text-purple-500">
                Anniversary Gifts
                <ChevronDown size={14}/>
              </button>

              <div className="absolute left-0 top-8 w-[600px] bg-white shadow-xl rounded-xl p-8 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition">

                <div className="grid grid-cols-2 gap-8">

                  <div>
                    <h4 className="font-semibold mb-3">Romantic</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>Couple Frames</li>
                      <li>Love Journals</li>
                      <li>Custom Gifts</li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Popular</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li>Wallet Cards</li>
                      <li>Photo Frames</li>
                      <li>Memory Boxes</li>
                    </ul>
                  </div>

                </div>

              </div>

            </div>



            <a className="hover:text-purple-500 cursor-pointer">
              Gifts by Relationship
            </a>

            <a className="hover:text-purple-500 cursor-pointer">
              Gifts by Type
            </a>

            <a className="hover:text-purple-500 cursor-pointer">
              Style Your Own Gifts
            </a>

          </nav>



          {/* Icons */}

          <div className="flex gap-4">

            <Search
              size={20}
              className="cursor-pointer"
              onClick={() => setSearchOpen(true)}
            />

            <User size={20} className="cursor-pointer"/>

            <Heart size={20} className="cursor-pointer"/>

            <ShoppingBag
              size={20}
              className="cursor-pointer"
              onClick={() => setCartOpen(true)}
            />

          </div>

        </div>



        {/* Mobile Drawer Menu */}

        {menuOpen && (

          <div className="fixed inset-0 z-50 flex">

            <div
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            ></div>

            <div className="relative w-[80%] max-w-sm bg-white h-full p-6 overflow-y-auto animate-slideInLeft">

              <div className="flex justify-between items-center mb-6">

                <h2 className="font-semibold text-lg">
                  Menu
                </h2>

                <button onClick={() => setMenuOpen(false)}>
                  <X size={22}/>
                </button>

              </div>


              <div className="space-y-5 text-sm">

                <div>
                  <div
                    onClick={() => toggleDropdown("birthday")}
                    className="flex justify-between items-center cursor-pointer"
                  >
                    Birthday Gifts <ChevronDown size={16}/>
                  </div>

                  {openDropdown === "birthday" && (
                    <div className="mt-2 ml-3 space-y-2 text-gray-500">
                      <div>For Him</div>
                      <div>For Her</div>
                      <div>Photo Gifts</div>
                    </div>
                  )}
                </div>


                <div>
                  <div
                    onClick={() => toggleDropdown("anniversary")}
                    className="flex justify-between items-center cursor-pointer"
                  >
                    Anniversary Gifts <ChevronDown size={16}/>
                  </div>

                  {openDropdown === "anniversary" && (
                    <div className="mt-2 ml-3 space-y-2 text-gray-500">
                      <div>Couple Gifts</div>
                      <div>Romantic Gifts</div>
                    </div>
                  )}
                </div>


                <div>Gifts by Relationship</div>
                <div>Gifts by Type</div>
                <div>Style Your Own Gifts</div>
                <div>Special Days</div>
                <div>Bulk Gifting</div>

              </div>


              <div className="mt-10 flex justify-between text-sm text-gray-500">
                <span>Track Order</span>
                <span>Log in</span>
              </div>

            </div>

          </div>

        )}

      </header>



      {/* Search Overlay */}

      <SearchOverlay
        open={searchOpen}
        setOpen={setSearchOpen}
      />



      {/* Cart Drawer */}

      <CartDrawer
        open={cartOpen}
        setOpen={setCartOpen}
      />

    </>
  );
}

export default Navbar;