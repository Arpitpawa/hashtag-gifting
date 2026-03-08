import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

function BestSellers() {

  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -350,
      behavior: "smooth"
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 350,
      behavior: "smooth"
    });
  };

  const products = [
    {
      name: "Custom Socks",
      price: "Rs. 590",
      old: "Rs. 690",
      save: "Save 14%",
      image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
      badge: "Best Seller"
    },
    {
      name: "CineMagic Clap",
      price: "Rs. 690",
      old: "Rs. 890",
      save: "Save 22%",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
      badge: ""
    },
    {
      name: "Travel Memory Box",
      price: "Rs. 1290",
      old: "Rs. 1390",
      save: "Save 7%",
      image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a",
      badge: ""
    },
    {
      name: "Wedding Caricature",
      price: "Rs. 490",
      old: "Rs. 590",
      save: "Save 17%",
      image: "https://images.unsplash.com/photo-1520857014576-2c4f4c972b57",
      badge: "Best Seller"
    },
    {
      name: "Metal Wallet Card",
      price: "Rs. 990",
      old: "Rs. 1090",
      save: "Save 10%",
      image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659",
      badge: "Best Seller"
    }
  ];

  const categories = [
    "Personalized",
    "Birthday",
    "Anniversary",
    "Girlfriend",
    "Boyfriend",
    "Cakes & Bouquet"
  ];

  return (

    <section className="py-24 bg-section">

      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}

        <div className="text-center mb-10">

          <h2 className="text-3xl font-semibold">
            Best Sellers
          </h2>

          <p className="text-gray-500 mt-2">
            Tried, tested, and totally gift-worthy!
          </p>

        </div>


        {/* CATEGORY PILLS */}

        <div className="flex justify-center flex-wrap gap-4 mb-14">

          {categories.map((cat, index) => (

            <button
              key={index}
              className={`
              px-6 py-2 rounded-full border transition text-sm
              ${index === 0
                ? "bg-[#cdb4db] text-white border-[#cdb4db]"
                : "border-gray-300 text-gray-700 hover:border-[#cdb4db] hover:text-[#cdb4db]"
              }`}
            >
              {cat}
            </button>

          ))}

        </div>


        {/* SLIDER */}

        <div className="relative">

          {/* LEFT BUTTON */}

          <button
            onClick={scrollLeft}
            className="absolute -left-6 top-1/2 -translate-y-1/2 bg-white shadow-md p-2 rounded-full z-10"
          >
            <ChevronLeft size={20}/>
          </button>


          {/* PRODUCTS */}

          <div
            ref={sliderRef}
            className="flex gap-8 overflow-x-auto scroll-smooth no-scrollbar"
          >

            {products.map((product, index) => (

              <div
                key={index}
                className="min-w-[280px] group"
              >

                {/* IMAGE */}

                <div className="relative overflow-hidden rounded-xl">

                  <img
                    src={product.image}
                    className="w-full h-[300px] object-cover transition duration-500 group-hover:scale-105"
                  />

                  {/* WISHLIST */}

                  <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">

                    <Heart size={16}/>

                  </button>


                  {/* BADGE */}

                  {product.badge && (

                    <span className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1 rounded-full">
                      {product.badge}
                    </span>

                  )}

                </div>


                {/* PRODUCT INFO */}

                <div className="mt-3">

                  <h3 className="text-gray-800 font-medium">
                    {product.name}
                  </h3>

                  <div className="flex items-center gap-2 text-sm mt-1">

                    <span className="font-semibold">
                      {product.price}
                    </span>

                    <span className="text-gray-400 line-through">
                      {product.old}
                    </span>

                    <span className="text-red-500">
                      {product.save}
                    </span>

                  </div>

                </div>

              </div>

            ))}

          </div>


          {/* RIGHT BUTTON */}

          <button
            onClick={scrollRight}
            className="absolute -right-6 top-1/2 -translate-y-1/2 bg-white shadow-md p-2 rounded-full z-10"
          >
            <ChevronRight size={20}/>
          </button>

        </div>

      </div>

    </section>

  );

}

export default BestSellers;