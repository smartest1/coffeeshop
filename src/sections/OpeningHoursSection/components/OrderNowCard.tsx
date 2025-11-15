export const OrderNowCard = () => {
  return (
    <div className="box-border caret-transparent shrink-0 max-w-full w-full pt-0 px-3 md:w-auto md:pt-[75px]">
      <h3 className="text-white text-[40px] font-bold box-border caret-transparent leading-[51.12px] mt-[-9.2px] text-center mb-4">
        Order{" "}
        <span className="text-red-700 box-border caret-transparent font-oswald">
          Now!
        </span>
      </h3>
      <div className="box-border caret-transparent shrink-0 text-center w-full">
        <a className="text-red-700 box-border caret-transparent hover:text-white hover:border-white">
          <button className="relative text-white text-sm font-medium bg-red-700 caret-transparent leading-[14px] uppercase align-middle z-[2] overflow-hidden pt-[21px] pb-5 px-[35px] rounded-[999px] before:accent-auto before:bg-white before:box-border before:caret-transparent before:text-white before:block before:text-sm before:not-italic before:normal-nums before:font-medium before:h-full before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:absolute before:text-center before:indent-[0px] before:uppercase before:visible before:w-0 before:z-[-1] before:rounded-[999px] before:border-separate before:left-0 before:bottom-0 before:font-oswald hover:text-red-700 hover:bg-black hover:border-red-700">
            ORDER NOW!
          </button>
        </a>
      </div>
    </div>
  );
};
