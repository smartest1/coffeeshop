export const HeroSlider = () => {
  return (
    <div className="box-border caret-transparent">
      <div className="relative caret-transparent h-[185px] max-w-[1720px] w-screen mx-auto md:h-[633px]">
        <div className="relative box-border caret-transparent h-full w-full z-30">
          <div className="absolute box-border caret-transparent h-full w-full z-[35] overflow-hidden left-0 top-0">
            <div className="absolute box-border caret-transparent h-full w-full z-[1] overflow-hidden left-0 top-0"></div>
            <div className="absolute box-border caret-transparent h-full w-full z-[2] overflow-hidden left-0 top-0">
              <div className="absolute caret-transparent h-[633px] w-[1280px] z-[1] overflow-hidden left-0 top-0 md:h-[395px] md:w-[800px]">
                <div className="absolute caret-transparent hidden h-full leading-[normal] w-full z-[1] left-0 top-0">
                  <img
                    src="https://c.animaapp.com/mi03a89xp5czEK/assets/hero_bg_3_1.png"
                    alt="hero img"
                    className="box-border caret-transparent h-[633px] w-[1281px] md:h-[395px] md:w-[800px]"
                  />
                </div>
              </div>
              <div className="absolute caret-transparent h-[185px] w-screen z-[1] overflow-hidden left-0 top-0 md:h-[633px]">
                <div className="absolute caret-transparent h-full leading-[normal] w-full z-[1] left-0 top-0">
                  <img
                    src="https://c.animaapp.com/mi03a89xp5czEK/assets/banner-4.webp"
                    alt="hero img"
                    className="box-border caret-transparent h-[185px] transform-none w-screen md:h-[633px] md:translate-x-[-0.5px] md:w-[1281px]"
                  />
                </div>
              </div>
            </div>
            <div className="absolute caret-transparent h-[0.148837px] w-[0.148837px] z-[102] left-[1236.84px] top-[316.426px] md:h-[0.0930232px] md:w-[0.0930232px] md:left-[773.023px] md:top-[197.453px]">
              <div className="text-white text-[19.3488px] bg-gray-600 caret-transparent hidden h-[58px] leading-[58px] text-center text-nowrap w-[58px] rounded-[194px] left-[1236.84px] top-[316.426px] md:text-[12.093px] md:rounded-[121px] md:left-[773.023px] md:top-[197.453px]">
                <i className="text-[19.3488px] box-border caret-transparent inline-block leading-[19.3488px] text-nowrap font-font_awesome_6_pro md:text-[12.093px] md:leading-[12.093px] before:accent-auto before:box-border before:caret-transparent before:text-white before:text-[19.3488px] before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[19.3488px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:text-nowrap before:visible before:border-separate before:font-font_awesome_6_pro before:md:text-[12.093px] before:md:leading-[12.093px]"></i>
              </div>
              <a
                href="#next"
                aria-label="jump to the next slide"
                className="absolute text-red-700 bg-[url(data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7)] box-border caret-transparent block h-full leading-[normal] w-full z-10 left-0 top-0 hover:text-white hover:border-white"
              ></a>
            </div>
            <div className="absolute caret-transparent h-[0.148837px] w-[0.148837px] z-[103] left-0 top-[316.426px] md:h-[0.0930232px] md:w-[0.0930232px] md:top-[197.453px]">
              <div className="text-white text-[19.3488px] bg-gray-600 caret-transparent hidden h-[58px] leading-[58px] text-center text-nowrap w-[58px] rounded-[194px] left-0 top-[316.426px] md:text-[12.093px] md:rounded-[121px] md:top-[197.453px]">
                <i className="text-[19.3488px] box-border caret-transparent inline-block leading-[19.3488px] text-nowrap font-font_awesome_6_pro md:text-[12.093px] md:leading-[12.093px] before:accent-auto before:box-border before:caret-transparent before:text-white before:text-[19.3488px] before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[19.3488px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:text-nowrap before:visible before:border-separate before:font-font_awesome_6_pro before:md:text-[12.093px] before:md:leading-[12.093px]"></i>
              </div>
              <a
                href="#prev"
                aria-label="jump to the previous slide"
                className="absolute text-red-700 bg-[url(data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7)] box-border caret-transparent block h-full leading-[normal] w-full z-10 left-0 top-0 hover:text-white hover:border-white"
              ></a>
            </div>
          </div>
        </div>
        <div className="absolute caret-transparent hidden h-10 w-10 z-40 bg-[position:-450px_-150px] -ml-5 -mt-5 left-2/4 top-2/4">
          <div className="bg-[url('https://al-reem-public.vercel.app/layerslider/skins/v6/loading.gif')] caret-transparent h-[22px] w-[22px] mt-[9px] mx-auto"></div>
        </div>
      </div>
    </div>
  );
};
