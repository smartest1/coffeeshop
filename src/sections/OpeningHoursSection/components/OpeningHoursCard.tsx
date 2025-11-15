export const OpeningHoursCard = () => {
  return (
    <div className="relative bg-black box-border caret-transparent text-center w-full z-[2] mb-[45px] mx-auto px-5 py-[45px] rounded-[20px] md:w-[390px] md:mb-0 md:mx-0 md:px-[50px]">
      <h2 className="text-white text-[28px] font-bold box-border caret-transparent leading-[36.4px] mt-[-6.44px] mb-4 md:text-4xl md:leading-[45px] md:mt-[-8.28px]">
        OPENING{" "}
        <span className="text-red-700 text-[28px] box-border caret-transparent leading-[36.4px] font-oswald md:text-4xl md:leading-[45px]">
          {" "}
          HOURS
        </span>
      </h2>
      <p className="border-b-stone-300 border-l-neutral-200 border-r-neutral-200 border-t-neutral-200 box-border caret-transparent flex justify-between leading-7 mb-2 pb-2 border-b">
        <span className="box-border caret-transparent block">Monday</span>
        <span className="box-border caret-transparent block">
          10:30 AM - 09:00 PM
        </span>
      </p>
      <p className="border-b-stone-300 border-l-neutral-200 border-r-neutral-200 border-t-neutral-200 box-border caret-transparent flex justify-between leading-7 mb-2 pb-2 border-b">
        <span className="box-border caret-transparent block">Tuesday</span>
        <span className="box-border caret-transparent block">
          10:30 AM - 09:00 PM
        </span>
      </p>
      <p className="border-b-stone-300 border-l-neutral-200 border-r-neutral-200 border-t-neutral-200 box-border caret-transparent flex justify-between leading-7 mb-2 pb-2 border-b">
        <span className="box-border caret-transparent block">Wednesday</span>
        <span className="box-border caret-transparent block">
          10:30 AM - 09:00 PM
        </span>
      </p>
      <p className="border-b-stone-300 border-l-neutral-200 border-r-neutral-200 border-t-neutral-200 box-border caret-transparent flex justify-between leading-7 mb-2 pb-2 border-b">
        <span className="box-border caret-transparent block">Thursday</span>
        <span className="box-border caret-transparent block">
          10:30 AM - 09:00 PM
        </span>
      </p>
      <p className="border-b-stone-300 border-l-neutral-200 border-r-neutral-200 border-t-neutral-200 box-border caret-transparent flex justify-between leading-7 mb-2 pb-2 border-b">
        <span className="box-border caret-transparent block">Friday</span>
        <span className="box-border caret-transparent block">
          10:30 AM - 09:00 PM
        </span>
      </p>
      <p className="border-b-stone-300 border-l-neutral-200 border-r-neutral-200 border-t-neutral-200 box-border caret-transparent flex justify-between leading-7 mb-2 pb-2 border-b">
        <span className="box-border caret-transparent block">Saturday</span>
        <span className="box-border caret-transparent block">
          10:30 AM - 09:00 PM
        </span>
      </p>
      <p className="border-b-stone-300 border-l-neutral-200 border-r-neutral-200 border-t-neutral-200 box-border caret-transparent flex justify-between leading-7 mb-2 pb-2 border-b">
        <span className="box-border caret-transparent block">Sunday</span>
        <span className="box-border caret-transparent block">
          10:30 AM - 09:00 PM
        </span>
      </p>
    </div>
  );
};
