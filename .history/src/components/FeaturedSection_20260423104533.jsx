function FeaturedSection() {
  const sections = [
    {
      title: "Birthday Newspaper",
      desc: "Introduce your loved-one to a gift that will never fade away — the Personalized Birthday Newspaper.",
      image:
        "https://confettigifts.in/cdn/shop/files/Birthday_Newspaper_1_2e5f732e-22b5-4da8-9bf2-87bcbfdc5f85.webp?v=1772023806&width=1080",
    },
    {
      title: "Personalized Wallet Card",
      desc: "A metal wallet card engraved with your favorite photo — a tiny keepsake that fits right in your pocket.",
      image:
        "https://confettigifts.in/cdn/shop/files/CopyofIMG_2507.jpg?v=1757329913&width=1080",
    },
    {
      title: "365 Days of Us",
      desc: "Capture your love story with 365 beautiful reasons why you love someone.",
      image:
        "https://confettigifts.in/cdn/shop/files/365_days_1.webp?v=1772095670&width=1080",
    },
  ];

  return (
    <section className="py-14 md:py-16 lg:py-20 .bg-section {
  background: var(--bg-section);
}">
      <div className="max-w-7xl mx-auto px-6 space-y-14 md:space-y-18">
        {/* Heading */}

        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-heading">
            Say Goodbye To Boring Gifts
          </h2>

          <p className="text-gray-500 mt-2">
            Your unique gifting experience starts here
          </p>
        </div>

        {/* Sections */}

        {sections.map((item, index) => (
          <div
            key={index}
            className={`grid md:grid-cols-2 gap-10 md:gap-14 items-center`}
          >
            {/* IMAGE */}

            <div
              className={`
                ${index % 2 !== 0 ? "md:order-2" : "md:order-1"}
              `}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full rounded-2xl shadow-md object-cover h-[320px] md:h-[420px]"
              />
            </div>

            {/* TEXT */}

            <div
              className={`
                ${index % 2 !== 0 ? "md:order-1" : "md:order-2"}
                mt-6 md:mt-0
              `}
            >
              <h3 className="text-3xl font-bold text-gray-800">{item.title}</h3>

              <p className="mt-4 text-gray-600 leading-relaxed max-w-md">
                {item.desc}
              </p>

              <button className="mt-6 px-6 py-3 bg-[var(--red)] text-white rounded-full hover:scale-105 hover:shadow-lg transition">
                Shop Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedSection;
