import { FooterLogo } from "./FooterLogo";
import { FooterContactInfo } from "./FooterContactInfo";

export const FooterContent = () => {
  return (
    <div className="box-border caret-transparent">
      <div className="items-center box-border caret-transparent flex flex-wrap">
        <FooterLogo />
        <div className="box-border caret-transparent basis-auto grow-0 shrink-0 max-w-full w-full md:basis-[0%] md:grow">
          <div className="text-[13.3333px] items-start border-b-neutral-200 border-l-neutral-200 border-r-neutral-200 border-t-gray-600 box-border caret-transparent gap-x-[50px] flex grid-cols-[auto] justify-center gap-y-[30px] pl-0 py-[35px] border-l-0 border-t md:border-l-gray-600 md:border-t-neutral-200 md:gap-x-[normal] md:grid-cols-[auto_auto_auto] md:justify-between md:gap-y-[normal] md:pl-[70px] md:py-[50px] md:border-t-0 md:border-l">
            <FooterContactInfo
              href="https://www.google.com/maps/dir//2130+Whittaker+Rd,+Ypsilanti,+MI+48197,+United+States/@42.2104158,-83.7023403,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x883ca7d972ad8645:0x7b593167c597c227!2m2!1d-83.6199395!2d42.2104453?entry=ttu&g_ep=EgoyMDI0MTIwMy4wIKXMDSoASAFQAw%3D%3D"
              iconClassName="text-white text-[22px] font-light bg-red-700 box-border caret-transparent inline-block h-14 leading-[56px] text-center w-14 rounded-[50%] font-font_awesome_6_pro before:accent-auto before:box-border before:caret-transparent before:text-white before:text-[22px] before:not-italic before:normal-nums before:font-light before:tracking-[normal] before:leading-[56px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_6_pro"
              title="Location:"
              content={
                <a
                  href="https://www.google.com/maps/dir//2130+Whittaker+Rd,+Ypsilanti,+MI+48197,+United+States/@42.2104158,-83.7023403,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x883ca7d972ad8645:0x7b593167c597c227!2m2!1d-83.6199395!2d42.2104453?entry=ttu&g_ep=EgoyMDI0MTIwMy4wIKXMDSoASAFQAw%3D%3D"
                  className="text-red-700 box-border caret-transparent text-center md:text-start hover:text-white hover:border-white"
                >
                  <p className="text-zinc-100 box-border caret-transparent leading-[23.3333px] mb-[-6.66667px] text-center md:text-start">
                    2130 Whittaker Rd,
                  </p>
                  <p className="text-zinc-100 box-border caret-transparent leading-[23.3333px] mb-[-6.66667px] text-center md:text-start">
                    Ypislanti,MI 48197
                  </p>
                </a>
              }
            />
            <FooterContactInfo
              href="tel://+1 734 879 0257"
              iconClassName="text-white text-[22px] font-light bg-red-700 box-border caret-transparent inline-block h-14 leading-[56px] text-center w-14 rounded-[50%] font-font_awesome_6_pro before:accent-auto before:box-border before:caret-transparent before:text-white before:text-[22px] before:not-italic before:normal-nums before:font-light before:tracking-[normal] before:leading-[56px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_6_pro"
              title="Call Now:"
              content={
                <p className="text-zinc-100 box-border caret-transparent leading-[23.3333px] mb-[-6.66667px] text-center md:text-start">
                  <a
                    href="tel://+1 734 879 0257"
                    className="text-[10px] box-border caret-transparent block leading-[17.5px] text-center w-fit mx-auto md:text-[13.3333px] md:leading-[23.3333px] md:text-start md:mx-0 hover:text-red-700 hover:border-red-700"
                  >
                    734 879 0257
                  </a>
                </p>
              }
            />
            <FooterContactInfo
              href="mailto://info@goodfoodmc.com"
              iconClassName="text-white text-[22px] font-light bg-red-700 box-border caret-transparent inline-block h-14 leading-[56px] text-center w-14 rounded-[50%] font-font_awesome_6_pro before:accent-auto before:box-border before:caret-transparent before:text-white before:text-[22px] before:not-italic before:normal-nums before:font-light before:tracking-[normal] before:leading-[56px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_6_pro"
              title="Email Now:"
              content={
                <p className="text-zinc-100 box-border caret-transparent leading-[23.3333px] mb-[-6.66667px] text-center md:text-start">
                  <a
                    href="mailto://info@goodfoodmc.com"
                    className="text-[10px] box-border caret-transparent block leading-[17.5px] text-center w-fit mx-auto md:text-[13.3333px] md:leading-[23.3333px] md:text-start md:mx-0 hover:text-red-700 hover:border-red-700"
                  >
                    info@goodfoodmc.com
                  </a>
                </p>
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};
