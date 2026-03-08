import { ChevronLeft, ChevronRight, Instagram } from "lucide-react";
import { useRef } from "react";

function InstagramSection() {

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

  const posts = [
    {
      image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a",
      link: "https://instagram.com"
    },
    {
      image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659",
      link: "https://instagram.com"
    },
    {
      image: "https://images.unsplash.com/photo-1519741497674-611481863552",
      link: "https://instagram.com"
    },
    {
      image: "https://images.unsplash.com/photo-1536303158031-c868b371399f",
      link: "https://instagram.com"
    },
    {
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
      link: "https://instagram.com"
    },
    {
      image: "https://images.unsplash.com/photo-1607082349566-187342175e2f",
      link: "https://instagram.com"
    }
  ];

  return (

    <section className="py-16 bg-white">

      <div className="max-w-[1400px] mx-auto px-4 md:px-8">

        {/* Title */}

        <div className="text-center mb-10">

          <h2 className="text-3xl md:text-4xl font-semibold">
            Follow Us On Instagram
          </h2>

          <p className="text-gray-500 mt-2">
            Real moments from our gifting community
          </p>

        </div>


        <div className="relative">

          {/* Left Arrow */}

          <button
            onClick={scrollLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-md p-3 rounded-full z-10 cursor-pointer hover:scale-105 transition"
          >
            <ChevronLeft size={20}/>
          </button>


          {/* Slider */}

          <div
            ref={sliderRef}
            className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar px-10"
          >

            {posts.map((post,index)=>(

              <a
                key={index}
                href={post.link}
                target="_blank"
                className="relative min-w-[260px] aspect-square rounded-xl overflow-hidden group cursor-pointer"
              >

                <img
                  src={post.image}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />

                {/* Overlay */}

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition flex items-center justify-center">

                  <Instagram
                    size={32}
                    className="text-white opacity-0 group-hover:opacity-100 transition"
                  />

                </div>

              </a>

            ))}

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

export default InstagramSection;