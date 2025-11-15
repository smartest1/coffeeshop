import { TestimonialCard } from "@/sections/Testimonials/components/TestimonialCard";

export const Testimonials = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <TestimonialCard
            quote="Best coffee in town! The atmosphere is perfect for working or catching up with friends."
            author="Sarah Johnson"
            role="Regular Customer"
          />
          <TestimonialCard
            quote="I'm obsessed with their caramel latte. The baristas really know their craft!"
            author="Michael Chen"
            role="Coffee Enthusiast"
          />
          <TestimonialCard
            quote="BrewHaven has become my second home. Great coffee, great people, great vibes."
            author="Emily Rodriguez"
            role="Local Artist"
          />
        </div>
      </div>
    </section>
  );
};
