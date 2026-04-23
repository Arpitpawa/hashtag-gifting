import { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Gift,
  Truck,
  ShieldCheck,
  Sparkles
} from "lucide-react";

function AnnouncementBar() {

  const messages = [
    {
      icon: <Gift size={14} />,
      text: "Free Gift on Every Order"
    },
    {
      icon: <Truck size={14} />,
      text: "Fast Delivery in 24–48 Hours"
    },
    {
      icon: <ShieldCheck size={14} />,
      text: "100% Secure Payments"
    },
    {
      icon: <Sparkles size={14} />,
      text: "Personalized Gifts Made With Love"
    }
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
    <div className="bg-[var(--black)] text-white text-[11.5px] py-2 border-b border-white/10">

      {/* FIXED WIDTH CONTAINER */}
      <div className="flex items-center justify-center">

        <div className="flex items-center justify-between w-[440px]">

          {/* LEFT ARROW */}
          <button onClick={prev} className="opacity-60">
            <ChevronLeft size={14} />
          </button>

          {/* TEXT AREA */}
          <div className="relative h-5 overflow-hidden flex items-center justify-center w-[300px]">

            <div
              className={`absolute flex items-center gap-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                animate
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >
              {/* ICON */}
              <span className="text-[var(--red)] opacity-90">
                {messages[index].icon}
              </span>

              {/* TEXT */}
              <span className="font-light tracking-wide text-white/90">
                {messages[index].text}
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