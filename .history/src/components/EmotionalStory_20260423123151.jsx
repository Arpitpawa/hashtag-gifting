function EmotionalStory() {
  return (
    <section className="py-16 bg-[var(--bg-main)]">

      <div className="max-w-7xl mx-auto px-6">

        {/* TOP CONTENT */}

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-16 items-center">

          {/* LEFT IMAGE */}

         {/* LEFT IMAGE */}

<div className="flex justify-center lg:justify-start lg:-ml-10">
  <img
    src="/images/gift-moment.png"
    alt="Gift Moment"
   className="w-full lg:w-[700px] xl:w-[820px] object-contain drop-shadow-xl"
  />

</div>


          {/* RIGHT TEXT */}

          <div className="max-w-xl">

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
              Helping people share life’s joy!
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              That small pause before they open it, the surprise in their eyes,
              the smile you were hoping for. It is the moment everything feels
              worth it, and we are here to help you get there every time.
            </p>

            <button
              className="
bg-[var(--red)]
text-white
px-8 py-3
rounded-full
font-medium
transition
hover:scale-105
hover:shadow-lg
"
            >
              Explore More
            </button>

          </div>

        </div>


        {/* TRUSTED BY */}

        <div className="mt-10 lg:mt-16 text-center">

          <h3 className="text-3xl font-semibold text-gray-800 mb-3">
            Trusted By Leading Brands
          </h3>

          <p className="text-gray-500 mb-12">
            We’ve proudly worked with companies and organizations across India
          </p>


          <div className="flex flex-wrap justify-center items-center gap-16">

            <img src="/logos/tata.png" className="h-10 opacity-60 hover:opacity-100 transition duration-300 grayscale hover:grayscale-0 transition duration-300"/>

            <img src="/logos/jio.png" className="h-10 opacity-60 hover:opacity-100 transition duration-300 grayscale hover:grayscale-0 transition duration-300"/>

            <img src="/logos/apollo.png" className="h-10 opacity-60 hover:opacity-100 transition duration-300 grayscale hover:grayscale-0 transition duration-300"/>

            <img src="/logos/fortis.png" className="h-10 opacity-60 hover:opacity-100 transition duration-300 grayscale hover:grayscale-0 transition duration-300"/>

            <img src="/logos/max.png" className="h-10 opacity-60 hover:opacity-100 transition duration-300 grayscale hover:grayscale-0 transition duration-300"/>

            <img src="/logos/reliance.png" className="h-10 opacity-60 hover:opacity-100 transition duration-300 grayscale hover:grayscale-0 transition duration-300"/>

          </div>

        </div>

      </div>

    </section>
  );
}

export default EmotionalStory;