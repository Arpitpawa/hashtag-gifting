import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function HeroSlider() {

  const navigate = useNavigate();

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a",
      title: "Personalized Gifts That Feel Special",
      text: "Create unforgettable moments with custom-made surprises",
      link: "/collections/personalized-gifts"
    },
    {
      image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659",
      title: "Make Every Occasion Memorable",
      text: "Beautiful gifts crafted for birthdays and anniversaries",
      link: "/collections/birthday-gifts"
    },
    {
      image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48",
      title: "Unique Gifts For Your Loved Ones",
      text: "Surprise them with something truly special",
      link: "/collections/anniversary-gifts"
    }
  ];

  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[520px] overflow-hidden">

      {slides.map((slide, index) => (

        <div
          key={index}
          onClick={() => navigate(slide.link)}
          className={`absolute w-full h-full cursor-pointer transition-opacity duration-700 ${
            index === current ? "opacity-100 z-10" : "opacity-0"
          }`}
        >

          {/* Background Image */}
          <img
            src={slide.image}
            alt="hero"
            className={`w-full h-full object-cover transition-transform duration-[6000ms] ${
              index === current ? "scale-110" : "scale-100"
            }`}
          />

          {/* Premium Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20"></div>

          {/* Content */}
          <div
            className={`absolute z-20 left-8 md:left-20 top-1/2 -translate-y-1/2 text-white max-w-xl backdrop-blur-sm transition-all duration-700 ${
              index === current
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >

            <h1 className="text-3xl md:text-5xl font-bold mb-4 leading-tight drop-shadow-lg">
              {slide.title}
            </h1>

            <p className="text-sm md:text-lg mb-6 text-gray-200">
              {slide.text}
            </p>

            <div className="flex gap-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(slide.link);
                }}
                className="bg-[var(--red)] hover:bg-[#c92f3c] px-6 py-3 rounded-full transition transform hover:scale-105 shadow-lg"
              >
                Shop Now
              </button>

              <button
                onClick={(e) => e.stopPropagation()}
                className="border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition"
              >
                Explore
              </button>
            </div>

          </div>

        </div>

      ))}

      {/* LEFT ARROW */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          prevSlide();
        }}
        className="
        absolute z-30 left-6 top-1/2 -translate-y-1/2
        bg-black/50 text-white
        p-3 rounded-full
        hover:bg-[var(--red)]
        shadow-lg
        transition duration-300
        hover:scale-110
        backdrop-blur-md
        "
      >
        <ChevronLeft size={22} />
      </button>

      {/* RIGHT ARROW */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          nextSlide();
        }}
        className="
        absolute z-30 right-6 top-1/2 -translate-y-1/2
        bg-black/50 text-white
        p-3 rounded-full
        hover:bg-[var(--red)]
        shadow-lg
        transition duration-300
        hover:scale-110
        backdrop-blur-md
        "
      >
        <ChevronRight size={22} />
      </button>

      {/* DOTS */}
      <div className="absolute z-30 bottom-8 left-1/2 -translate-x-1/2 flex gap-3">

        {slides.map((_, index) => (

          <button
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              setCurrent(index);
            }}
            className={`w-3 h-3 rounded-full transition ${
              index === current
                ? "bg-[var(--red)] scale-110"
                : "bg-white/50"
            }`}
          />

        ))}

      </div>

    </section>
  );
}

export default HeroSlider;