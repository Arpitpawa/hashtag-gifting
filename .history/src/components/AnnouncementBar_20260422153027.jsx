import { Gift, Truck } from "lucide-react";

function AnnouncementBar() {
  return (
    <div className="bg-[var(--pastel-beige)] text-black text-sm py-2 border-b border-gray-200">

      <div className="container-custom flex items-center justify-center gap-6 text-center font-medium">

        <span className="flex items-center gap-2">
          <Gift size={16} className="text-[var(--red)]" />
          Free Gift on Every Order
        </span>

        <span className="hidden sm:block text-gray-400">|</span>

        <span className="flex items-center gap-2">
          <Truck size={16} className="text-[var(--red)]" />
          Fast Delivery in 24–48 Hours
        </span>

      </div>

    </div>
  );
}

export default AnnouncementBar;