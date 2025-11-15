import { AboutContent } from "@/sections/AboutSection/components/AboutContent";

export const AboutSection = () => {
  return (
    <div className="relative box-border caret-transparent z-[2] py-6">
      <div className="box-border caret-transparent max-w-none w-full mb-0 mx-auto px-3 md:max-w-[1140px] md:mb-12">
        <AboutContent />
      </div>
      <div className="absolute box-border caret-transparent hidden max-w-[100px] z-[-1] left-[0%] bottom-[0%] md:max-w-[180px]">
        <img
          src="https://c.animaapp.com/mi03a89xp5czEK/assets/leaf_3.png"
          alt="shape"
          className="box-border caret-transparent max-w-full"
        />
      </div>
    </div>
  );
};
