export const MobileOrderButton = () => {
  return (
    <div className="box-border caret-transparent block shrink-0 max-w-full min-h-[auto] min-w-[auto] px-3 md:hidden md:min-h-0 md:min-w-0">
      <div className="items-center box-border caret-transparent gap-x-[15px] flex h-full gap-y-[15px]">
        <a className="relative text-white text-sm font-medium bg-red-700 box-border caret-transparent block leading-[14px] min-h-[auto] min-w-[auto] text-center uppercase align-middle z-[2] overflow-hidden p-3 rounded-[999px] md:min-h-0 md:min-w-0 before:accent-auto before:bg-white before:box-border before:caret-transparent before:text-white before:block before:text-sm before:not-italic before:normal-nums before:font-medium before:h-full before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:absolute before:text-center before:indent-[0px] before:uppercase before:visible before:w-0 before:z-[-1] before:rounded-[999px] before:border-separate before:left-0 before:bottom-0 before:font-oswald hover:text-red-700 hover:bg-white hover:border-red-700">
          ORDER NOW!
        </a>
      </div>
    </div>
  );
};
