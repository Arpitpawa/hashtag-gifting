import { useState, useEffect } from "react";
import { Gift, Truck } from "lucide-react";

function AnnouncementBar() {

  const messages = [
    { icon: <Gift size={16} />, text: "Free Gift on Every Order" },
    { icon: <Truck size={16} />, text: "Fast Delivery in 24–48 Hours" }
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[var(--pastel-beige)] text-black text-sm py-2 border-b border-gray-200">

      <div className="flex items-center justify-center gap-2 font-medium">

        <span className="text-[var(--red)]">
          {messages[index].icon}
        </span>

        {messages[index].text}

      </div>

    </div>
  );
}

export default AnnouncementBar;