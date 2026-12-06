import { FiTruck, FiMapPin, FiShield, FiHeart } from "react-icons/fi";

const features = [
  {
    icon: FiTruck,
    title: "Fast Local Delivery",
    description: "Get your daily essentials delivered from nearby stores.",
  },
  {
    icon: FiMapPin,
    title: "Nearby Stores",
    description: "Discover trusted businesses around your neighbourhood.",
  },
  {
    icon: FiShield,
    title: "Trusted Shopping",
    description: "Shop confidently with transparent pricing and support.",
  },
  {
    icon: FiHeart,
    title: "Support Local",
    description: "Every order helps local businesses grow.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-secondary text-sm font-semibold">WHY HYPERLOCAL?</p>
        <h2 className="text-3xl font-bold text-primary mt-3">
          Shopping Made Closer & Easier
        </h2>
        <p className="text-gray-500 mt-3">
          We connect you with local stores to make everyday shopping simple,
          convenient and reliable.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div key={feature.title} className="text-center p-6">
              <div className="w-16 h-16 mx-auto bg-orange-100 text-gray-700 rounded-2xl flex items-center justify-center">
                <Icon size={30} />
              </div>

              <h3 className="font-bold text-gray-900 mt-5">{feature.title}</h3>

              <p className="text-gray-500 text-sm leading-6 mt-3">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WhyChooseUs;
