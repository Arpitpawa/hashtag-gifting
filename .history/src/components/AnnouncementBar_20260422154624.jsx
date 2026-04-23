import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function AnnouncementBar() {

  const messages = [
    "Free Gift on Every Order",
    "Fast Delivery in 24–48 Hours",
    "100% Secure Payments",
    "Personalized Gifts Made With Love"
  ];

  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  const changeSlide = (newIndex) => {
    setAnimate(false);

    setTimeout(() => {
      setIndex(newIndex);
      setAnimate(true);
    }, 120);
  };

  const next = () => {
    changeSlide((index + 1) % messages.length);
  };

  const prev = () => {
    changeSlide((index - 1 + messages.length) % messages.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      next();
    }, 3500);

    return () => clearInterval(interval);
  }, [index]);

  return (
    <div className="bg-[var(--black)] text-white text-[11.5px] py-1.5 border-b border-white/10">

      {/* FIXED WIDTH CONTAINER */}
      <div className="flex items-center justify-center">

        <div className="flex items-center justify-between w-[420px]">

          {/* LEFT ARROW */}
          <button onClick={prev} className="opacity-60">
            <ChevronLeft size={14} />
          </button>

          {/* TEXT AREA (FIXED WIDTH) */}
          <div className="relative h-5 overflow-hidden flex items-center justify-center w-[280px]">

            <div
              className={`absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                animate
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >
              <span className="font-light tracking-wide text-white/90">
                {messages[index]}
              </span>
            </div>

          </div>

          {/* RIGHT ARROW */}
          <button onClick={next} className="opacity-60">
            <ChevronRight size={14} />
          </button>

        </div>

      </div>

    </div>
  );
}

export default AnnouncementBar;