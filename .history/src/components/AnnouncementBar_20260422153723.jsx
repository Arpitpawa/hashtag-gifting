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
      icon: <Gift size={16} className="text-[var(--red)]" />,
      text: "Free Gift on Every Order"
    },
    {
      icon: <Truck size={16} className="text-[var(--red)]" />,
      text: "Fast Delivery in 24–48 Hours"
    },
    {
      icon: <ShieldCheck size={16} className="text-[var(--red)]" />,
      text: "100% Secure Payments"
    },
    {
      icon: <Sparkles size={16} className="text-[var(--red)]" />,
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
    <div className="bg-[var(--black)] text-white text-sm py-2 border-b border-white/10">

      <div className="flex items-center justify-center gap-4">

        {/* LEFT ARROW */}
        <button
          onClick={prev}
          className="opacity-60 hover:opacity-100 hover:text-[var(--red)] transition"
        >
          <ChevronLeft size={18} />
        </button>

        {/* TEXT */}
        <div className="overflow-hidden h-6 flex items-center">

          <div
            className={`flex items-center gap-2 font-medium transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              animate
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            {messages[index].icon}
            {messages[index].text}
          </div>

        </div>

        {/* RIGHT ARROW */}
        <button
          onClick={next}
          className="opacity-60 hover:opacity-100 hover:text-[var(--red)] transition"
        >
          <ChevronRight size={18} />
        </button>

      </div>

    </div>
  );
}

export default AnnouncementBar;