import { Instagram } from "lucide-react";

function InstagramSection() {

  const posts = [
    "https://images.unsplash.com/photo-1519741497674-611481863552",
    "https://images.unsplash.com/photo-1513885535751-8b9238bd345a",
    "https://images.unsplash.com/photo-1511988617509-a57c8a288659",
    "https://images.unsplash.com/photo-1607082349566-187342175e2f",
    "https://images.unsplash.com/photo-1536303158031-c868b371399f",
    "https://images.unsplash.com/photo-1529336953121-a0a3d7a0c9c4"
  ];

  return (

    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}

        <div className="text-center mb-16">

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Follow Us On Instagram
          </h2>

          <p className="text-gray-500 mt-2">
            Get inspired by real moments shared by our customers
          </p>

        </div>

        {/* Grid */}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">

          {posts.map((img, index) => (

            <div
              key={index}
              className="relative group overflow-hidden rounded-lg"
            >

              <img
                src={img}
                className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
              />

              {/* Hover Overlay */}

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">

                <Instagram size={28} color="white" />

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>

  );
}

export default InstagramSection;