import { Logo } from "@/components/Logo";
import { MobileOrderButton } from "@/sections/Header/components/MobileOrderButton";
import { DesktopNav } from "@/sections/Header/components/DesktopNav";
import { DesktopOrderButton } from "@/sections/Header/components/DesktopOrderButton";

export const Navbar = () => {
  return (
    <div className="items-center box-border caret-transparent flex flex-wrap justify-between -mx-3">
      <Logo />
      <MobileOrderButton />
      <DesktopNav />
      <DesktopOrderButton />
    </div>
  );
};
