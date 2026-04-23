import { Gift, Truck, ShieldCheck, Star } from "lucide-react";

function WhyChooseUs() {

  const features = [
    {
      icon: <Gift size={32} />,
      title: "Personalized Gifts",
      desc: "Create unique gifts with custom photos, names, and messages."
    },
    {
      icon: <Truck size={32} />,
      title: "Fast Delivery",
      desc: "Quick and reliable shipping to deliver your gifts on time."
    },
    {
      icon: <ShieldCheck size={32} />,
      title: "Secure Payments",
      desc: "Multiple payment options with complete transaction security."
    },
    {
      icon: <Star size={32} />,
      title: "Premium Quality",
      desc: "We ensure top quality products crafted with attention to detail."
    }
  ];

  return (

    <section className="py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}

        <div className="text-center mb-16">

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Why Choose Us
          </h2>

          <p className="text-gray-500 mt-2">
            We make gifting easy, memorable and special
          </p>

        </div>


        {/* Features Grid */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {features.map((feature, index) => (

            <div
              key={index}
              className="text-center p-6 rounded-xl bg-white shadow-sm hover:shadow-lg transition"
            >

              <div className="flex justify-center mb-4 text-[var(--red)]">
                {feature.icon}
              </div>

              <h3 className="font-semibold text-lg text-gray-900">
                {feature.title}
              </h3>

              <p className="text-gray-500 mt-2 text-sm">
                {feature.desc}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>

  );
}

export default WhyChooseUs;