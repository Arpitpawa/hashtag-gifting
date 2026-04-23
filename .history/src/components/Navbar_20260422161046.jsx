import { useState, useRef, useEffect } from "react";
import AnnouncementBar from "./AnnouncementBar";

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

  const searchRef = useRef();

  // close search on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <>
      <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">

        {/* Announcement */}
        <AnnouncementBar />

        {/* NAVBAR */}
        <div className="grid grid-cols-3 items-center px-6 lg:px-14 py-2.5">

          {/* LEFT - LOGO */}
          <div className="flex items-center gap-3">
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
        {/* CENTER MENU */}
<div className="hidden lg:flex justify-center">

  <nav className="flex items-center gap-8 text-[12px] font-medium text-gray-600 whitespace-nowrap">

    {/* Birthday */}
    <div className="group relative">
      <button className="flex items-center gap-1">
        Birthday Gifts <ChevronDown size={12}/>
      </button>

      {/* DROPDOWN */}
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

    {/* SIMPLE LINKS */}
    <div>Gifts by Relationship</div>
    <div>Gifts by Type</div>
    <div>Style Your Own Gifts</div>

  </nav>

</div>

          {/* RIGHT SIDE */}
          <div className="flex items-center justify-end gap-4" ref={searchRef}>

            {/* SEARCH */}
            <div className="relative hidden lg:block">

              <div
                onClick={() => setSearchOpen(!searchOpen)}
                className="flex items-center border border-gray-300 px-3 py-1 rounded-md w-[220px] bg-gray-50 cursor-text"
              >
                <Search size={14} className="text-gray-400 mr-2"/>
                <span className="text-[12px] text-gray-500">
                  Search
                </span>
              </div>

              {/* DROPDOWN */}
              {searchOpen && (
                <div className="absolute right-0 top-10 w-[420px] bg-white shadow-2xl rounded-xl p-5 z-50">

                  {/* Popular */}
                  <div className="mb-4">
                    <h4 className="text-xs text-gray-500 mb-2">
                      Popular Choices
                    </h4>

                    <div className="flex gap-2 flex-wrap">
                      <span className="px-3 py-1 bg-gray-100 text-xs rounded-full">
                        Best Selling
                      </span>
                      <span className="px-3 py-1 bg-gray-100 text-xs rounded-full">
                        Photo Frames
                      </span>
                      <span className="px-3 py-1 bg-gray-100 text-xs rounded-full">
                        Gifts for Her
                      </span>
                    </div>
                  </div>

                  {/* Products */}
                  <div>
                    <h4 className="text-xs text-gray-500 mb-3">
                      Recommended
                    </h4>

                    <div className="grid grid-cols-4 gap-3">
                      {[1,2,3,4].map((item) => (
                        <div key={item}>
                          <div className="h-20 bg-gray-100 rounded-md mb-2"></div>
                          <p className="text-[11px] text-gray-600 truncate">
                            Gift Item
                          </p>
                          <p className="text-[11px] text-[var(--red)]">
                            ₹499
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

            </div>

            {/* ICONS */}
            <User size={17} className="text-gray-600 cursor-pointer"/>
            <Heart size={17} className="text-gray-600 cursor-pointer"/>
            <ShoppingBag size={17} className="text-gray-600 cursor-pointer"/>

          </div>

        </div>

        {/* MOBILE MENU */}
        {menuOpen && (
          <div className="fixed inset-0 z-50 flex">

            <div
              className="absolute inset-0 bg-black/40"
              onClick={() => setMenuOpen(false)}
            ></div>

            <div className="relative w-[80%] max-w-sm bg-white h-full p-6">

              <div className="flex justify-between items-center mb-6">
                <h2 className="font-semibold text-lg">Menu</h2>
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
    </>
  );
}

export default Navbar;