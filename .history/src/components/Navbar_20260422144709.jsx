import { Search, User, Heart, ShoppingBag } from "lucide-react";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">

      <div className="container-custom flex items-center justify-between h-16">

        {/* LOGO */}
        <h1 className="text-xl font-bold tracking-wide">
          Hashtag<span className="text-[var(--red)]">Gifting</span>
        </h1>

        {/* NAV LINKS */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">

          <a href="#" className="nav-link">Birthday Gifts</a>
          <a href="#" className="nav-link">Anniversary Gifts</a>
          <a href="#" className="nav-link">Gifts by Relationship</a>
          <a href="#" className="nav-link">Gifts by Type</a>
          <a href="#" className="nav-link">Style Your Own</a>

        </nav>

        {/* ICONS */}
        <div className="flex items-center gap-4">

          <Search className="icon-style" size={20} />
          <User className="icon-style" size={20} />
          <Heart className="icon-style" size={20} />
          <ShoppingBag className="icon-style" size={20} />

        </div>

      </div>

    </header>
  );
}

export default Navbar;