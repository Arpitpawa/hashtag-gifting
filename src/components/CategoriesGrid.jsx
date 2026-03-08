function CategoriesGrid() {

  const categories = [
    {
      name: "Caricatures",
      image: "https://confettigifts.in/cdn/shop/files/1-18_3e0b801c-29e2-447f-aa02-ad252287f7f2.webp?v=1768217385&width=1080",
    },
    {
      name: "Romantic Gifts",
      image: "https://confettigifts.in/cdn/shop/files/Birthday_Newspaper_1_2e5f732e-22b5-4da8-9bf2-87bcbfdc5f85.webp?v=1772023806&width=1080",
    },
    {
      name: "Personalized",
      image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a",
    },
    {
      name: "Cakes & Bouquet",
      image: "https://confettigifts.in/cdn/shop/files/2-26_38120185-cb89-4d6c-84d3-476503f87ea2.webp?v=1757329489&width=1080",
    },
    {
      name: "Gift Hampers",
      image: "https://confettigifts.in/cdn/shop/files/openwhen1.jpg?v=1757330150&width=1800",
    },
    {
      name: "Gift Packaging",
      image: "https://confettigifts.in/cdn/shop/files/3-33.webp?v=1757329685&width=1080",
    }
  ];

  return (

    <section className="min-h-[90vh] py-12 md:py-16 bg-section">

      <div className="max-w-[1450px] mx-auto px-4 md:px-6 lg:px-8">

        {/* TITLE */}

        <div className="text-center mb-10">

          <h2 className="text-3xl md:text-4xl font-semibold">
            Gifts By Types
          </h2>

          <p className="text-gray-500 mt-2">
            Find your perfect gift match
          </p>

        </div>

        {/* GRID */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

          {categories.map((cat,index)=>{

            const largeCard = index < 2;

            return (

              <a
                key={index}
                href="#"
                className={`
                relative rounded-2xl overflow-hidden group cursor-pointer
                ${largeCard ? "md:col-span-2 md:aspect-[4/3]" : "aspect-square"}
                `}
              >

                {/* IMAGE */}

                <img
                  src={cat.image}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* OVERLAY */}

                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition"></div>

                {/* TEXT */}

                <h3 className="absolute bottom-4 left-4 text-white text-sm md:text-lg font-semibold">
                  {cat.name}
                </h3>

              </a>

            );

          })}

        </div>

      </div>

    </section>

  );

}

export default CategoriesGrid;