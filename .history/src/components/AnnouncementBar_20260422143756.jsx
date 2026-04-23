import { Gift, Truck } from "lucide-react";

function AnnouncementBar() {
  return (
    <div className="bg-[var(--black)] text-white text-sm py-2 overflow-hidden border-b border-white/10">

      <div className="whitespace-nowrap animate-marquee flex items-center font-medium tracking-wide">

        {/* ITEM 1 */}
        <span className="mx-10 flex items-center gap-2">
          <Gift size={16} className="text-[var(--red)]" />
          Free Gift on Every Purchase
        </span>

        {/* ITEM 2 */}
        <span className="mx-10 flex items-center gap-2">
          <Truck size={16} className="text-[var(--red)]" />
          24 - 48 Hours Delivery Available
        </span>

        {/* REPEAT FOR LOOP EFFECT */}
        <span className="mx-10 flex items-center gap-2">
          <Gift size={16} className="text-[var(--red)]" />
          Free Gift on Every Purchase
        </span>

        <span className="mx-10 flex items-center gap-2">
          <Truck size={16} className="text-[var(--red)]" />
          24 - 48 Hours Delivery Available
        </span>

      </div>

    </div>
  );
}

export default AnnouncementBar;