export const Footer = () => {
  return (
    <footer className="bg-amber-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center">
                <span className="text-white text-2xl font-bold">☕</span>
              </div>
              <span className="text-2xl font-bold">BrewHaven</span>
            </div>
            <p className="text-amber-200">
              Crafting perfect coffee experiences since 2020
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#menu" className="text-amber-200 hover:text-white transition-colors">Menu</a></li>
              <li><a href="#about" className="text-amber-200 hover:text-white transition-colors">About</a></li>
              <li><a href="#contact" className="text-amber-200 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">Follow Us</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Facebook</a></li>
              <li><a href="#" className="text-amber-200 hover:text-white transition-colors">Twitter</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4">Newsletter</h4>
            <p className="text-amber-200 mb-4">Get updates on new drinks and special offers</p>
            <input 
              type="email" 
              placeholder="Your email" 
              className="w-full px-4 py-2 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>
        </div>
        
        <div className="border-t border-amber-800 pt-8 text-center text-amber-200">
          <p>&copy; 2025 BrewHaven. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
