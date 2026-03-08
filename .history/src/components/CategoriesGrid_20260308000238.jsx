function CategoriesGrid() {

  const categories = [
    {
      name: "Caricatures",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    },
    {
      name: "Romantic Gifts",
      image: "https://images.unsplash.com/photo-1519741497674-611481863552",
    },
    {
      name: "Personalized",
      image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a",
    },
    {
      name: "Cakes & Bouquet",
      image: "https://images.unsplash.com/photo-1536303158031-c868b371399f",
    },
    {
      name: "Gift Hampers",
      image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659",
    },
    {
      name: "Gift Packaging",
      image: "https://images.unsplash.com/photo-1607082349566-187342175e2f",
    }
  ];

  return (

    <section className="py-14 md:py-16 lg:py-18 bg-section">

      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}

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

          {categories.map((cat,index)=>(

            <div
              key={index}
              className={`
              relative rounded-2xl overflow-hidden group cursor-pointer
              h-[170px] md:h-[190px] lg:h-[210px]
              ${index < 2 ? "md:col-span-2 md:h-[300px]" : ""}
              `}
            >

              <img
                src={cat.image}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition"></div>

              <h3 className="absolute bottom-4 left-4 text-white text-sm md:text-lg font-semibold">
                {cat.name}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>

  );

}

export default CategoriesGrid;