import { Logo } from "@/components/Logo";
import { Navigation } from "@/sections/Header/components/Navigation";
import { CTAButton } from "@/sections/Header/components/CTAButton";

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Logo />
          <Navigation />
          <CTAButton />
        </div>
      </div>
    </header>
  );
};
