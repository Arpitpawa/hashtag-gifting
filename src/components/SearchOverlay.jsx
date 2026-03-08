import { useState } from "react";
import { X, Search } from "lucide-react";

const suggestions = [
  "hamper",
  "holi",
  "gifts for him",
  "birthday gift",
  "custom gifts"
];

const collections = [
  "For Her",
  "For Him",
  "Gift Hampers"
];

const products = [
  {
    name: "Open When Gift Box - Personalized gifts for Special Gifting",
    image: "/images/giftbox.jpg"
  },
  {
    name: "The Headline Moment – Custom Newspaper Print",
    image: "/images/newspaper.jpg"
  },
  {
    name: "Savour the Goodness",
    image: "/images/hamper.jpg"
  }
];

export default function SearchOverlay({ open, setOpen }) {

  const [query, setQuery] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-white">

      {/* Top Search Bar */}

      <div className="max-w-6xl mx-auto px-6 pt-12">

        <div className="flex items-center gap-4">

          <div className="flex-1 relative">

            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="w-full border border-gray-400 rounded-md px-5 py-3 pr-12 outline-none"
            />

            <Search
              size={20}
              className="absolute right-4 top-3.5 text-gray-600"
            />

          </div>

          <button onClick={() => setOpen(false)}>
            <X size={22}/>
          </button>

        </div>

      </div>


      {/* Search Results */}

      {query && (

        <div className="max-w-6xl mx-auto mt-10 px-6 grid grid-cols-2 gap-16">

          {/* Suggestions */}

          <div>

            <h3 className="font-medium mb-4 border-b pb-2">
              Suggestions
            </h3>

            <ul className="space-y-3">

              {suggestions
                .filter((item) =>
                  item.toLowerCase().includes(query.toLowerCase())
                )
                .map((item, index) => (
                  <li
                    key={index}
                    className="cursor-pointer hover:text-purple-600"
                  >
                    {item}
                  </li>
                ))}

            </ul>


            <h3 className="font-medium mt-8 mb-4 border-b pb-2">
              Collections
            </h3>

            <ul className="space-y-3 text-gray-600">

              {collections.map((item, index) => (
                <li key={index} className="cursor-pointer hover:text-black">
                  {item}
                </li>
              ))}

            </ul>

          </div>



          {/* Products */}

          <div>

            <h3 className="font-medium mb-4 border-b pb-2">
              Products
            </h3>

            <div className="space-y-5">

              {products.map((product, index) => (

                <div
                  key={index}
                  className="flex gap-4 items-center cursor-pointer hover:bg-gray-50 p-2 rounded-md"
                >

                  <img
                    src={product.image}
                    alt=""
                    className="w-14 h-14 object-cover rounded"
                  />

                  <p className="text-sm text-gray-700">
                    {product.name}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      )}

    </div>
  );
}