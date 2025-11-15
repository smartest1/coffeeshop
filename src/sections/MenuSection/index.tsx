import { MobileMenuLayout } from "@/sections/MenuSection/components/MobileMenuLayout";
import { DesktopMenuLayout } from "@/sections/MenuSection/components/DesktopMenuLayout";

export const MenuSection = () => {
  return (
    <section className="relative bg-black box-border caret-transparent z-[2] pt-20 md:pt-[120px]">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1140px]">
        <div className="relative text-red-700 text-xl font-semibold box-border caret-transparent gap-x-2 flex shrink-0 justify-center gap-y-2 capitalize -mt-1.5 mb-[17px] font-oswald md:mb-5">
          <h2 className="text-white text-[28px] font-bold box-border caret-transparent leading-[36.4px] mt-[-6.44px] normal-case font-oswald md:text-4xl md:leading-[45px] md:mt-[-8.28px]">
            OUR{" "}
            <span className="text-red-700 text-[28px] box-border caret-transparent leading-[36.4px] font-oswald md:text-4xl md:leading-[45px]">
              {" "}
              MENU
            </span>
          </h2>
        </div>
        <div className="box-border caret-transparent px-[15px] py-10 rounded-[10px] md:px-10">
          <MobileMenuLayout />
          <DesktopMenuLayout />
        </div>
      </div>
      <div className="absolute box-border caret-transparent z-[-1] right-[5%] top-[12%]">
        <img
          src="https://c.animaapp.com/mi03a89xp5czEK/assets/leaf_4.png"
          alt="shape"
          className="box-border caret-transparent max-w-full"
        />
      </div>
      <div className="absolute box-border caret-transparent z-[-1] left-[4%] top-[36%]">
        <img
          src="https://c.animaapp.com/mi03a89xp5czEK/assets/leaf_4.png"
          alt="shape"
          className="box-border caret-transparent max-w-full"
        />
      </div>
    </section>
  );
};
