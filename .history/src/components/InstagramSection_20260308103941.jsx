import { useEffect } from "react";

function InstagramSection() {

  useEffect(() => {
    if (window.instgrm) {
      window.instgrm.Embeds.process();
    }
  }, []);

  return (

    <section className="py-16 bg-white">

      <div className="max-w-[1400px] mx-auto px-4 md:px-8">

        <div className="text-center mb-10">

          <h2 className="text-3xl md:text-4xl font-semibold">
            Follow Us On Instagram
          </h2>

          <p className="text-gray-500 mt-2">
            See how people are gifting with us
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <blockquote
            className="instagram-media"
            data-instgrm-permalink="https://www.instagram.com/p/POST_ID/"
            data-instgrm-version="14"
          ></blockquote>

          <blockquote
            className="instagram-media"
            data-instgrm-permalink="https://www.instagram.com/p/POST_ID/"
            data-instgrm-version="14"
          ></blockquote>

          <blockquote
            className="instagram-media"
            data-instgrm-permalink="https://www.instagram.com/p/POST_ID/"
            data-instgrm-version="14"
          ></blockquote>

        </div>

      </div>

    </section>

  );

}

export default InstagramSection;