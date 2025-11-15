export const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-6">
              Our Story
            </h2>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              Founded in 2020, BrewHaven started with a simple mission: to bring exceptional coffee and genuine hospitality to our community.
            </p>
            <p className="text-lg text-gray-700 mb-4 leading-relaxed">
              Every cup we serve is a testament to our commitment to quality, sustainability, and the art of coffee making. We believe that great coffee has the power to bring people together and brighten their day.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              From our carefully selected beans to our expertly trained baristas, every detail matters. We're not just serving coffee – we're creating experiences.
            </p>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl h-96 flex items-center justify-center text-9xl shadow-2xl">
              ☕
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
