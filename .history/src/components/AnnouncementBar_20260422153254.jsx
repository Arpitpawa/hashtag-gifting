import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

function AnnouncementBar() {

  const messages = [
    "Free Gift on Every Order 🎁",
    "Fast Delivery in 24–48 Hours 🚚",
    "100% Secure Payments 🔒",
    "Personalized Gifts Made With Love 💝"
  ];

  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  const next = () => {
    setAnimate(false);
    setTimeout(() => {
      setIndex((prev) => (prev + 1) % messages.length);
      setAnimate(true);
    }, 100);
  };

  const prev = () => {
    setAnimate(false);
    setTimeout(() => {
      setIndex((prev) => (prev - 1 + messages.length) % messages.length);
      setAnimate(true);
    }, 100);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      next();
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#7C9A92] text-white text-sm py-2 relative">

      {/* LEFT ARROW */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 transition"
      >
        <ChevronLeft size={18} />
      </button>

      {/* TEXT */}
      <div className="flex justify-center items-center overflow-hidden h-6">

        <div
          className={`transition-all duration-500 ${
            animate ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          {messages[index]}
        </div>

      </div>

      {/* RIGHT ARROW */}
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100 transition"
      >
        <ChevronRight size={18} />
      </button>

    </div>
  );
}

export default AnnouncementBar;