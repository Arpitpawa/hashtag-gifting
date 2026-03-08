import { Heart, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

function BestSellers() {

  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -320,
      behavior: "smooth"
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 320,
      behavior: "smooth"
    });
  };

  const products = [
    {
      name: "Custom Socks",
      price: "Rs. 590",
      image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
    },
    {
      name: "CineMagic Clap",
      price: "Rs. 690",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9"
    },
    {
      name: "Travel Memory Box",
      price: "Rs. 1290",
      image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a"
    },
    {
      name: "Wedding Caricature",
      price: "Rs. 490",
      image: "https://images.unsplash.com/photo-1520857014576-2c4f4c972b57"
    },
    {
      name: "Metal Wallet Card",
      price: "Rs. 990",
      image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659"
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
    <section className="py-20 bg-section">

      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <div className="text-center mb-10">

          <h2 className="text-3xl font-heading font-bold">
            Best Sellers
          </h2>

          <p className="text-gray-500 mt-2">
            Tried, tested, and totally gift-worthy!
          </p>

        </div>

        {/* Category Pills */}
        <div className="flex justify-center flex-wrap gap-4 mb-12">

          {categories.map((cat, index) => (

            <button
              key={index}
              className={`px-6 py-2 rounded-full border transition
              ${index === 0
                ? "bg-[#cdb4db] text-white border-[#cdb4db]"
                : "border-gray-300 text-gray-700 hover:border-[#cdb4db] hover:text-[#cdb4db]"
              }`}
            >
              {cat}
            </button>

          ))}

        </div>

        {/* Slider Controls */}
        <div className="relative">

          {/* Left Button */}
          <button
            onClick={scrollLeft}
            className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full"
          >
            <ChevronLeft size={20}/>
          </button>

          {/* Products */}
          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar"
          >

            {products.map((product, index) => (

              <div
                key={index}
                className="min-w-[260px] bg-white rounded-xl shadow-sm hover:shadow-lg transition p-3"
              >

                <div className="relative overflow-hidden rounded-lg">

                  <img
                    src={product.image}
                    className="w-full h-60 object-cover hover:scale-105 transition duration-500"
                  />

                  <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow">

                    <Heart size={16} />

                  </button>

                </div>

                <h3 className="mt-3 font-medium text-gray-800">
                  {product.name}
                </h3>

                <p className="text-gray-700 font-semibold">
                  {product.price}
                </p>

              </div>

            ))}

          </div>

          {/* Right Button */}
          <button
            onClick={scrollRight}
            className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md p-2 rounded-full"
          >
            <ChevronRight size={20}/>
          </button>

        </div>

      </div>

    </section>
  );
}

export default BestSellers;