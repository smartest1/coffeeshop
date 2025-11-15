import { MenuItem } from "@/sections/Menu/components/MenuItem";

export const Menu = () => {
  return (
    <section id="menu" className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">
            Our Signature Menu
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Crafted with passion, served with perfection
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <MenuItem
            image="☕"
            name="Classic Espresso"
            description="Rich, bold, and perfectly balanced shot of pure coffee bliss"
            price="$3.50"
          />
          <MenuItem
            image="🥤"
            name="Caramel Latte"
            description="Smooth espresso with steamed milk and sweet caramel drizzle"
            price="$5.50"
          />
          <MenuItem
            image="🧊"
            name="Iced Mocha"
            description="Chilled espresso with chocolate and milk over ice"
            price="$5.75"
          />
          <MenuItem
            image="🍵"
            name="Matcha Latte"
            description="Premium Japanese matcha with steamed milk"
            price="$5.25"
          />
          <MenuItem
            image="🥐"
            name="Cappuccino"
            description="Equal parts espresso, steamed milk, and foam"
            price="$4.50"
          />
          <MenuItem
            image="🌿"
            name="Herbal Tea"
            description="Selection of organic herbal teas"
            price="$3.75"
          />
        </div>
      </div>
    </section>
  );
};
