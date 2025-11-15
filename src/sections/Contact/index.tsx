export const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Visit Us Today
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We'd love to serve you
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl">
            <div className="text-5xl mb-4">📍</div>
            <h3 className="text-xl font-bold text-amber-900 mb-2">Location</h3>
            <p className="text-gray-700">123 Coffee Street</p>
            <p className="text-gray-700">Downtown, CA 90210</p>
          </div>
          
          <div className="text-center p-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl">
            <div className="text-5xl mb-4">⏰</div>
            <h3 className="text-xl font-bold text-amber-900 mb-2">Hours</h3>
            <p className="text-gray-700">Mon - Fri: 7am - 8pm</p>
            <p className="text-gray-700">Sat - Sun: 8am - 9pm</p>
          </div>
          
          <div className="text-center p-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl">
            <div className="text-5xl mb-4">📞</div>
            <h3 className="text-xl font-bold text-amber-900 mb-2">Contact</h3>
            <p className="text-gray-700">(555) 123-4567</p>
            <p className="text-gray-700">hello@brewhaven.com</p>
          </div>
        </div>
      </div>
    </section>
  );
};
