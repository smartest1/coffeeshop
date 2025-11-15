export const Navigation = () => {
  return (
    <nav className="hidden md:flex items-center gap-8">
      <a href="#home" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
        Home
      </a>
      <a href="#menu" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
        Menu
      </a>
      <a href="#about" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
        About
      </a>
      <a href="#contact" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
        Contact
      </a>
    </nav>
  );
};
