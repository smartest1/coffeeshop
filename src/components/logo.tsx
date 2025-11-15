export const Logo = () => {
  return (
    <div className="flex items-center">
      <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
        <div className="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center">
          <span className="text-white text-2xl font-bold">☕</span>
        </div>
        <span className="text-2xl font-bold text-amber-900">BrewHaven</span>
      </a>
    </div>
  );
};
