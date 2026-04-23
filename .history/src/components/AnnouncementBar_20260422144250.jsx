import { Gift, Truck, ShieldCheck, Sparkles } from "lucide-react";

function AnnouncementBar() {
  return (
    <div className="bg-[var(--black)] text-white text-sm py-2 overflow-hidden border-b border-white/10">

      <div className="relative w-full overflow-hidden">

        {/* TRACK */}
        <div className="flex animate-marquee gap-16 w-max">

          {/* CONTENT (REPEAT TWICE FOR PERFECT LOOP) */}

          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-16">

              <span className="flex items-center gap-2 whitespace-nowrap hover:text-[var(--red)] transition">
                <Gift size={16} className="text-[var(--red)]" />
                Free Gift on Every Order
              </span>

              <span className="flex items-center gap-2 whitespace-nowrap hover:text-[var(--red)] transition">
                <Truck size={16} className="text-[var(--red)]" />
                Fast Delivery in 24–48 Hours
              </span>

              <span className="flex items-center gap-2 whitespace-nowrap hover:text-[var(--red)] transition">
                <ShieldCheck size={16} className="text-[var(--red)]" />
                100% Secure Payments
              </span>

              <span className="flex items-center gap-2 whitespace-nowrap hover:text-[var(--red)] transition">
                <Sparkles size={16} className="text-[var(--red)]" />
                Personalized Gifts Made With Love
              </span>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default AnnouncementBar;