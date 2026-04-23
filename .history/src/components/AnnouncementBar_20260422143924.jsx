import { Gift, Truck } from "lucide-react";

function AnnouncementBar() {
  return (
    <div className="bg-[var(--black)] text-white text-sm py-2 overflow-hidden border-b border-white/10">

      {/* MARQUEE CONTAINER */}
      <div className="flex w-max animate-marquee items-center font-medium tracking-wide">

        {/* CONTENT BLOCK (REPEATED) */}
        <div className="flex items-center gap-10 px-10">

          <span className="flex items-center gap-2 whitespace-nowrap">
            <Gift size={16} className="text-[var(--red)]" />
            Free Gift on Every Purchase
          </span>

          <span className="flex items-center gap-2 whitespace-nowrap">
            <Truck size={16} className="text-[var(--red)]" />
            24 - 48 Hours Delivery Available
          </span>

        </div>

        {/* DUPLICATE FOR SMOOTH LOOP */}
        <div className="flex items-center gap-10 px-10">

          <span className="flex items-center gap-2 whitespace-nowrap">
            <Gift size={16} className="text-[var(--red)]" />
            Free Gift on Every Purchase
          </span>

          <span className="flex items-center gap-2 whitespace-nowrap">
            <Truck size={16} className="text-[var(--red)]" />
            24 - 48 Hours Delivery Available
          </span>

        </div>

      </div>

    </div>
  );
}

export default AnnouncementBar;