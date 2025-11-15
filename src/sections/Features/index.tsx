import { FeatureCard } from "@/sections/Features/components/FeatureCard";

export const Features = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Why Choose BrewHaven?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We're passionate about delivering the perfect coffee experience
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon="🌱"
            title="Organic Beans"
            description="We source only the finest organic, fair-trade coffee beans from sustainable farms around the world."
          />
          <FeatureCard
            icon="👨‍🍳"
            title="Expert Baristas"
            description="Our skilled baristas are trained in the art of coffee making, ensuring every cup is perfect."
          />
          <FeatureCard
            icon="🏠"
            title="Cozy Atmosphere"
            description="Relax in our warm, inviting space designed for comfort, conversation, and creativity."
          />
        </div>
      </div>
    </section>
  );
};
