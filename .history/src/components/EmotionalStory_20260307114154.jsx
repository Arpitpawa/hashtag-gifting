function EmotionalStory() {
  return (
    <section className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        {/* TOP CONTENT */}

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT IMAGE */}

          <div className="flex justify-center lg:justify-start">

            <img
              src="/images/gift-moment.png"
              alt="Gift Moment"
              className="
              w-full
              max-w-xl
              lg:max-w-2xl
              object-contain
              "
            />

          </div>


          {/* RIGHT TEXT */}

          <div className="max-w-xl">

            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight mb-6">
              Helping people share life’s joy!
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              That small pause before they open it, the surprise in their eyes,
              the smile you were hoping for. It is the moment everything feels
              worth it, and we are here to help you get there every time.
            </p>

            <button
              className="
              bg-primary
              hover:bg-primaryHover
              text-white
              px-8
              py-3
              rounded-full
              font-medium
              transition
              "
            >
              Explore More
            </button>

          </div>

        </div>


        {/* TRUSTED BY */}

        <div className="mt-28 text-center">

          <h3 className="text-3xl font-semibold text-gray-800 mb-3">
            Trusted By Leading Brands
          </h3>

          <p className="text-gray-500 mb-12">
            We’ve proudly worked with companies and organizations across India
          </p>


          <div className="flex flex-wrap justify-center items-center gap-16">

            <img src="/logos/tata.png" className="h-10 opacity-70 hover:opacity-100 transition duration-300"/>

            <img src="/logos/jio.png" className="h-10 opacity-70 hover:opacity-100 transition duration-300"/>

            <img src="/logos/apollo.png" className="h-10 opacity-70 hover:opacity-100 transition duration-300"/>

            <img src="/logos/fortis.png" className="h-10 opacity-70 hover:opacity-100 transition duration-300"/>

            <img src="/logos/max.png" className="h-10 opacity-70 hover:opacity-100 transition duration-300"/>

            <img src="/logos/reliance.png" className="h-10 opacity-70 hover:opacity-100 transition duration-300"/>

          </div>

        </div>

      </div>

    </section>
  );
}

export default EmotionalStory;