export const AboutContent = () => {
  return (
    <div className="items-center box-border caret-transparent flex flex-wrap -mx-3">
      <div className="box-border caret-transparent shrink-0 max-w-full w-full mb-10 px-3 md:w-[58.3333%] md:mb-0">
        <div className="relative box-border caret-transparent inline-block">
          <img
            src="https://c.animaapp.com/mi03a89xp5czEK/assets/Banner-2.webp"
            alt="About"
            className="box-border caret-transparent max-w-full"
          />
          <div className="absolute items-center bg-black box-border caret-transparent gap-x-[15px] flex max-w-[50%] gap-y-[15px] left-auto right-0 bottom-0 md:bg-transparent md:left-[62%] md:right-auto md:bottom-5">
            <h3 className="text-red-700 text-5xl font-bold box-border caret-transparent leading-[48px] md:text-[52px] md:leading-[52px]">
              <span className="text-5xl box-border caret-transparent leading-[48px] md:text-[52px] md:leading-[52px]">
                24
              </span>
            </h3>
            <div className="box-border caret-transparent basis-[0%] grow">
              <p className="text-[10px] font-medium box-border caret-transparent leading-[17.5px] mb-[-3px] uppercase md:text-sm md:leading-[24.5px] md:mb-[-4.2px]">
                YEARS OF
              </p>
              <h5 className="text-white text-xs font-semibold box-border caret-transparent leading-[17.004px] uppercase md:text-[22px] md:leading-[31.174px]">
                Experience
              </h5>
            </div>
          </div>
        </div>
      </div>
      <div className="box-border caret-transparent shrink-0 max-w-full w-full px-3 md:w-[41.6667%]">
        <div className="box-border caret-transparent text-center ml-0 md:text-left md:ml-6">
          <div className="relative box-border caret-transparent text-center z-[2] mb-[25px] md:text-left md:mb-[30px]">
            <span className="relative text-red-700 text-xl font-semibold box-border caret-transparent inline-block text-center capitalize -mt-1.5 mb-[17px] font-oswald md:text-left md:mb-5">
              {" "}
              About Us{" "}
            </span>
            <h2 className="text-white text-[28px] font-bold box-border caret-transparent leading-[36.4px] mt-[-6.44px] text-center mb-[15px] md:text-4xl md:leading-[45px] md:mt-[-8.28px] md:text-left">
              We Always Provide Quality Authentic Foods For You
            </h2>
          </div>
          <p className="box-border caret-transparent leading-7 text-center -mt-2 mb-6 md:text-left">
            At Al-Reem, we serve authentic Mediterranean cuisine made with
            fresh, high-quality ingredients. From classic dishes to specialty
            favorites, each bite brings the rich flavors and traditions of the
            Mediterranean to your table. Experience the taste of true
            Mediterranean.
          </p>
        </div>
      </div>
    </div>
  );
};
