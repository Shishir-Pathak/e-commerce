import React from "react";

const features = [
  {
    title: "Fast Delivery",
    description:
      "Get your products delivered quickly with our optimized logistics system.",
    icon: "🚀",
  },
  {
    title: "Secure Payments",
    description:
      "All transactions are encrypted and secured for your safety.",
    icon: "🔒",
  },
  {
    title: "Quality Products",
    description:
      "We offer only high-quality, verified products from trusted sellers.",
    icon: "⭐",
  },
  {
    title: "Easy Returns",
    description:
      "Not satisfied? Enjoy hassle-free returns within 7 days.",
    icon: "🔄",
  },
];

const Features = () => {
  return (
    <section id="features" className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-900">
          Why Choose Us
        </h2>
        <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
          We provide the best shopping experience with premium features
          designed just for you.
        </p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 text-center shadow-sm hover:shadow-lg transition"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
