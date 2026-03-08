import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import ProductCard from "./ProductCard";

function TrendingGifts() {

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
      name: "Custom Spotify Frame",
      price: 799,
      original: 999,
      image: "https://confettigifts.in/cdn/shop/files/IMG_4445_1_e23966fa-521b-4638-8d9d-55c6f0777333.jpg?v=1757330233&width=1080",
      best: true
    },
    {
      name: "Photo Memory Box",
      price: 1290,
      original: 1490,
      image: "https://confettigifts.in/cdn/shop/files/3-23_9b47acbf-38bf-4d61-bb12-80c9dfb97afd.webp?v=1768650539",
      best: false
    },
    {
      name: "Personalized Keychain",
      price: 399,
      original: 499,
      image: "https://travelsleek.in/cdn/shop/files/739.jpg?v=1735279777&width=3072",
      best: false
    },
    {
      name: "LED Name Frame",
      price: 999,
      original: 1299,
      image: "https://static-assets-prod.fnp.com/images/pr/l/v20230816154401/personalised-name-lamp_1.jpg",
      best: true
    },
    {
      name: "Couple Photo Frame",
      price: 699,
      original: 799,
      image: "https://cdn1.igp.com/f_auto,q_auto,t_pnopt12prodlp/products/p-personalized-radiant-love-golden-metal-photo-frame-432583-m.jpg",
      best: true
    }
  ];

  return (

    <section className="py-16 md:py-20 bg-white">

      <div className="max-w-[1400px] mx-auto px-4 md:px-8">

        {/* Title */}

        <div className="text-center mb-10">

          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
            Trending Personalized Gifts
          </h2>

          <p className="text-gray-500 mt-2">
            Gifts people are loving right now
          </p>

        </div>


        {/* Slider */}

        <div className="relative">

          {/* Left Arrow */}

          <button
  onClick={scrollLeft}
  className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-md p-3 rounded-full z-10 cursor-pointer hover:scale-105 transition"
>
            <ChevronLeft size={20}/>
          </button>


          {/* Products */}

          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar px-10"
          >

            {products.map((product, index) => (

              <div
                key={index}
                className="min-w-[240px]"
              >
                <ProductCard product={product} />
              </div>

            ))}

            {/* View All Card */}

            <div className="min-w-[240px] flex items-center justify-center">

              <button className="border px-6 py-3 rounded-md hover:bg-gray-100 transition flex items-center gap-2 cursor-pointer">

                View All Gifts

                <ChevronRight size={18}/>

              </button>

            </div>

          </div>


          {/* Right Arrow */}

          <button
  onClick={scrollRight}
  className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-md p-3 rounded-full z-10 cursor-pointer hover:scale-105 transition"
>
            <ChevronRight size={20}/>
          </button>

        </div>

      </div>

    </section>

  );
}

export default TrendingGifts;