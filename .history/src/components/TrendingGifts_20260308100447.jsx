import ProductCard from "./ProductCard";

function TrendingGifts() {

  const products = [
    {
      name: "Custom Spotify Frame",
      price: 799,
      original: 999,
      image: "https://images.unsplash.com/photo-1513885535751-8b9238bd345a",
      best: true
    },
    {
      name: "Photo Memory Box",
      price: 1290,
      original: 1490,
      image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659",
      best: false
    },
    {
      name: "Personalized Keychain",
      price: 399,
      original: 499,
      image: "https://images.unsplash.com/photo-1607082349566-187342175e2f",
      best: false
    },
    {
      name: "LED Name Frame",
      price: 999,
      original: 1299,
      image: "https://images.unsplash.com/photo-1536303158031-c868b371399f",
      best: true
    },
    {
      name: "Couple Photo Frame",
      price: 699,
      original: 799,
      image: "https://images.unsplash.com/photo-1519741497674-611481863552",
      best: true
    }
  ];

  return (

    <section className="py-16 md:py-20 bg-white">

      <div className="max-w-[1400px] mx-auto px-4 md:px-8">

        {/* Section Title */}

        <div className="text-center mb-10">

          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
            Trending Personalized Gifts
          </h2>

          <p className="text-gray-500 mt-2">
            Gifts people are loving right now
          </p>

        </div>


        {/* Products Grid */}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">

          {products.map((product, index) => (

            <ProductCard
              key={index}
              product={product}
            />

          ))}

        </div>

      </div>

    </section>

  );
}

export default TrendingGifts;