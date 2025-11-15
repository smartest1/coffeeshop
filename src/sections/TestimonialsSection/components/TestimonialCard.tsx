export type TestimonialCardProps = {
  testimonialText: string;
  authorName: string;
  authorImageUrl: string;
  variant: string;
};

export const TestimonialCard = (props: TestimonialCardProps) => {
  const isVariant1 =
    props.variant ===
    "static text-black bg-transparent shadow-none box-content caret-black text-start z-auto rounded-none md:relative md:text-gray-600 md:aspect-auto md:bg-white md:shadow-[rgba(1,15,28,0.08)_0px_3px_15px_0px] md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:text-left md:decoration-auto md:underline-offset-auto md:z-[2] md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:p-10 md:scroll-m-0 md:scroll-p-[auto]";
  const isVariant2 =
    props.variant ===
    "relative text-gray-600 bg-white shadow-[rgba(1,15,28,0.08)_0px_3px_15px_0px] box-border caret-transparent text-left z-[2] overflow-hidden px-5 py-10 rounded-[15px] md:px-10";

  return (
    <div className={`md:rounded-[20px] ${props.variant}`}>
      <div
        className={` ${isVariant1 ? "box-content caret-black mb-0 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[21px] md:scroll-m-0 md:scroll-p-[auto]" : "box-border caret-transparent mb-[21px]"}`}
      >
        <img
          src="https://c.animaapp.com/mi03a89xp5czEK/assets/quote_left.svg"
          alt="quote"
          className={` ${isVariant1 ? "box-content caret-black block max-w-none w-auto md:aspect-auto md:box-border md:caret-transparent md:inline-block md:max-w-full md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-10 md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]" : "box-border caret-transparent inline-block max-w-full w-10"}`}
        />
      </div>
      <p
        className={`text-black ${isVariant1 ? "box-content caret-black h-auto leading-[normal] mb-0 md:aspect-auto md:box-border md:caret-transparent md:h-[70px] md:leading-7 md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-4 md:scroll-m-0 md:scroll-p-[auto]" : "box-border caret-transparent h-[70px] leading-7 mb-4"}`}
      >
        {props.testimonialText}
      </p>
      <div
        className={` ${isVariant1 ? "box-content caret-black mb-0 md:aspect-auto md:box-border md:caret-transparent md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-[23px] md:scroll-m-0 md:scroll-p-[auto]" : "box-border caret-transparent mb-[23px]"}`}
      >
        <i
          className={` ${isVariant1 ? "md:text-amber-400 md:text-sm md:font-black md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-[14px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mr-[3px] md:scroll-m-0 md:scroll-p-[auto] md:font-font_awesome_6_pro before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-amber-400 before:md:text-sm before:md:not-italic before:md:normal-nums before:md:font-black before:md:tracking-[normal] before:md:leading-[14px] before:md:list-outside before:md:list-disc before:md:pointer-events-auto before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:visible before:md:border-separate before:md:font-font_awesome_6_pro" : "text-amber-400 text-sm font-black box-border caret-transparent inline-block leading-[14px] mr-[3px] font-font_awesome_6_pro before:accent-auto before:box-border before:caret-transparent before:text-amber-400 before:text-sm before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_6_pro"}`}
        ></i>
        <i
          className={` ${isVariant1 ? "md:text-amber-400 md:text-sm md:font-black md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-[14px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mr-[3px] md:scroll-m-0 md:scroll-p-[auto] md:font-font_awesome_6_pro before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-amber-400 before:md:text-sm before:md:not-italic before:md:normal-nums before:md:font-black before:md:tracking-[normal] before:md:leading-[14px] before:md:list-outside before:md:list-disc before:md:pointer-events-auto before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:visible before:md:border-separate before:md:font-font_awesome_6_pro" : "text-amber-400 text-sm font-black box-border caret-transparent inline-block leading-[14px] mr-[3px] font-font_awesome_6_pro before:accent-auto before:box-border before:caret-transparent before:text-amber-400 before:text-sm before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_6_pro"}`}
        ></i>
        <i
          className={` ${isVariant1 ? "md:text-amber-400 md:text-sm md:font-black md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-[14px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mr-[3px] md:scroll-m-0 md:scroll-p-[auto] md:font-font_awesome_6_pro before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-amber-400 before:md:text-sm before:md:not-italic before:md:normal-nums before:md:font-black before:md:tracking-[normal] before:md:leading-[14px] before:md:list-outside before:md:list-disc before:md:pointer-events-auto before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:visible before:md:border-separate before:md:font-font_awesome_6_pro" : "text-amber-400 text-sm font-black box-border caret-transparent inline-block leading-[14px] mr-[3px] font-font_awesome_6_pro before:accent-auto before:box-border before:caret-transparent before:text-amber-400 before:text-sm before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_6_pro"}`}
        ></i>
        <i
          className={` ${isVariant1 ? "md:text-amber-400 md:text-sm md:font-black md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-[14px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mr-[3px] md:scroll-m-0 md:scroll-p-[auto] md:font-font_awesome_6_pro before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-amber-400 before:md:text-sm before:md:not-italic before:md:normal-nums before:md:font-black before:md:tracking-[normal] before:md:leading-[14px] before:md:list-outside before:md:list-disc before:md:pointer-events-auto before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:visible before:md:border-separate before:md:font-font_awesome_6_pro" : "text-amber-400 text-sm font-black box-border caret-transparent inline-block leading-[14px] mr-[3px] font-font_awesome_6_pro before:accent-auto before:box-border before:caret-transparent before:text-amber-400 before:text-sm before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_6_pro"}`}
        ></i>
        <i
          className={` ${isVariant1 ? "md:text-amber-400 md:text-sm md:font-black md:aspect-auto md:box-border md:caret-transparent md:inline-block md:leading-[14px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mr-[3px] md:scroll-m-0 md:scroll-p-[auto] md:font-font_awesome_6_pro before:md:accent-auto before:md:box-border before:md:caret-transparent before:md:text-amber-400 before:md:text-sm before:md:not-italic before:md:normal-nums before:md:font-black before:md:tracking-[normal] before:md:leading-[14px] before:md:list-outside before:md:list-disc before:md:pointer-events-auto before:md:text-left before:md:no-underline before:md:indent-[0px] before:md:normal-case before:md:visible before:md:border-separate before:md:font-font_awesome_6_pro" : "text-amber-400 text-sm font-black box-border caret-transparent inline-block leading-[14px] mr-[3px] font-font_awesome_6_pro before:accent-auto before:box-border before:caret-transparent before:text-amber-400 before:text-sm before:not-italic before:normal-nums before:font-black before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_6_pro"}`}
        ></i>
      </div>
      <div
        className={` ${isVariant1 ? "[align-items:normal] box-content caret-black gap-x-[normal] block gap-y-[normal] md:items-center md:aspect-auto md:box-border md:caret-transparent md:gap-x-[15px] md:flex md:overscroll-x-auto md:overscroll-y-auto md:gap-y-[15px] md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]" : "items-center box-border caret-transparent gap-x-[15px] flex gap-y-[15px]"}`}
      >
        <div
          className={` ${isVariant1 ? "box-content caret-black min-h-0 min-w-0 w-auto rounded-none md:aspect-auto md:box-border md:caret-transparent md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:w-[60px] md:overflow-hidden md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto] md:rounded-[99px]" : "box-border caret-transparent w-[60px] overflow-hidden rounded-[99px]"}`}
        >
          <img
            src={props.authorImageUrl}
            alt="Avater"
            className={` ${isVariant1 ? "box-content caret-black block max-w-none md:aspect-auto md:box-border md:caret-transparent md:inline-block md:max-w-full md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]" : "box-border caret-transparent inline-block max-w-full"}`}
          />
        </div>
        <div
          className={` ${isVariant1 ? "box-content caret-black basis-auto grow-0 min-h-0 min-w-0 md:aspect-auto md:box-border md:caret-transparent md:basis-[0%] md:grow md:min-h-[auto] md:min-w-[auto] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]" : "box-border caret-transparent basis-[0%] grow"}`}
        >
          <h3
            className={`text-black ${isVariant1 ? "text-[18.72px] font-bold box-content caret-black leading-[normal] mb-0 md:text-xl md:font-semibold md:aspect-auto md:box-border md:caret-transparent md:leading-[25.56px] md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:mb-0.5 md:scroll-m-0 md:scroll-p-[auto]" : "text-xl font-semibold box-border caret-transparent leading-[25.56px] mb-0.5"}`}
          >
            {props.authorName}
          </h3>
        </div>
      </div>
    </div>
  );
};
