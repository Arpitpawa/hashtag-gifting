import React from "react";

function Home() {
  return (
    <div className="font-sans">

      {/* HERO */}
      <section className="bg-[#F9F7F6] py-16">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-4 md:px-6">

          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-[#111] leading-tight">
              Personalized Gifts That Feel Special
            </h1>

            <p className="mt-4 text-gray-600">
              Create unforgettable moments with custom-made surprises
            </p>

            <button className="mt-6 px-6 py-3 bg-[#E53935] text-white rounded-full hover:opacity-90 cursor-pointer">
              Shop Now
            </button>
          </div>

          <img
            src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a"
            className="rounded-2xl w-full h-[350px] object-cover"
          />

        </div>
      </section>

      {/* TRUST */}
      <section className="bg-white py-8 border-t border-b">
        <h3 className="text-center text-gray-500 mb-6">
          Trusted by Leading Brands
        </h3>

        <div className="flex justify-center gap-10 flex-wrap opacity-70">
          <img src="https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg" className="h-8 grayscale"/>
          <img src="https://upload.wikimedia.org/wikipedia/commons/9/9b/Jio_logo.svg" className="h-8 grayscale"/>
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5c/Relience_Industries_Logo.svg" className="h-8 grayscale"/>
        </div>
      </section>

      {/* STORY */}
      <section className="bg-[#F9F7F6] py-14">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center px-4 md:px-6">

          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552"
            className="w-full max-w-md mx-auto rounded-xl"
          />

          <div>
            <h2 className="text-3xl font-bold text-[#111]">
              Helping people share life’s joy!
            </h2>

            <p className="mt-4 text-gray-600">
              The moment they open your gift — that’s what matters most.
            </p>

            <button className="mt-6 px-6 py-3 border border-[#111] rounded-full hover:bg-black hover:text-white transition cursor-pointer">
              Explore More
            </button>
          </div>

        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="bg-white py-14">
        <h2 className="text-center text-3xl font-bold mb-10">
          Best Sellers
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 px-4 md:px-6 max-w-7xl mx-auto">

          {[1,2,3,4,5].map((item) => (
            <div key={item} className="bg-white rounded-xl p-3 hover:shadow-md transition cursor-pointer">

              <img
                src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
                className="rounded-xl w-full h-48 object-cover"
              />

              <h3 className="mt-2 text-sm text-gray-800">
                Custom Gift
              </h3>

              <p className="text-[#E53935] font-semibold">
                Rs. 590
              </p>

            </div>
          ))}

        </div>
      </section>

      {/* GIFT TYPES */}
      <section className="bg-[#F9F7F6] py-14">
        <h2 className="text-center text-3xl font-bold mb-10">
          Gifts By Types
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 md:px-6 max-w-7xl mx-auto">

          {["Romantic", "Birthday", "Personalized", "Corporate"].map((cat) => (
            <div key={cat} className="relative rounded-xl overflow-hidden cursor-pointer group">

              <img
                src="https://images.unsplash.com/photo-1513885535751-8b9238bd345a"
                className="w-full h-40 object-cover"
              />

              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition"></div>

              <h3 className="absolute bottom-3 left-3 text-white font-semibold">
                {cat}
              </h3>

            </div>
          ))}

        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="bg-white py-14">
        <h2 className="text-center text-2xl font-bold mb-6">
          From Our Instagram
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 px-4 md:px-6 max-w-6xl mx-auto">

          {[1,2,3,4].map((i) => (
            <img
              key={i}
              src="https://images.unsplash.com/photo-1511988617509-a57c8a288659"
              className="w-full h-40 object-cover rounded-lg"
            />
          ))}

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-4 gap-10">

          <div>
            <h3 className="text-xl font-bold">#tag</h3>
            <p className="text-gray-400 mt-2">
              Personalized gifting made easy
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="text-gray-400 space-y-2 text-sm">
              <li>About</li>
              <li>Contact</li>
              <li>Shop</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Support</h4>
            <ul className="text-gray-400 space-y-2 text-sm">
              <li>Shipping</li>
              <li>Returns</li>
              <li>FAQ</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Stay Updated</h4>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded bg-gray-800 text-white outline-none"
            />
          </div>

        </div>
      </footer>

    </div>
  );
}

export default Home;