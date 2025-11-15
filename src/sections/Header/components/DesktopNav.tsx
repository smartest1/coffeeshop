export const DesktopNav = () => {
  return (
    <div className="box-border caret-transparent shrink-0 max-w-full text-right w-3/12 px-3 md:w-auto">
      <nav className="box-border caret-transparent hidden md:inline-block">
        <ul className="box-border caret-transparent pl-0">
          <li className="relative box-border caret-transparent inline-block list-none mr-[15px]">
            <a
              href="#"
              className="relative text-white font-medium box-border caret-transparent block uppercase py-[46.5px] hover:text-red-700 hover:border-red-700"
            >
              Home
            </a>
          </li>
          <li className="relative box-border caret-transparent inline-block list-none mx-[15px]">
            <a
              href="#menu"
              className="relative text-white font-medium box-border caret-transparent block uppercase py-[46.5px] hover:text-red-700 hover:border-red-700"
            >
              Menu
            </a>
          </li>
          <li className="relative box-border caret-transparent inline-block list-none mx-[15px]">
            <a
              href="#location"
              className="relative text-white font-medium box-border caret-transparent block uppercase py-[46.5px] hover:text-red-700 hover:border-red-700"
            >
              Location
            </a>
          </li>
          <li className="relative box-border caret-transparent inline-block list-none ml-[15px]">
            <a
              href="#location"
              className="relative text-white font-medium box-border caret-transparent block uppercase py-[46.5px] hover:text-red-700 hover:border-red-700"
            >
              Contact Us
            </a>
          </li>
        </ul>
      </nav>
      <button
        type="button"
        className="text-white text-xl bg-red-700 caret-transparent inline-block h-10 text-center w-10 p-0 rounded-md md:hidden hover:text-red-700 hover:bg-white hover:border-red-700"
      >
        <i className="box-border caret-transparent inline-block leading-5 font-font_awesome_6_pro before:accent-auto before:box-border before:caret-transparent before:text-white before:text-xl before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-font_awesome_6_pro"></i>
      </button>
    </div>
  );
};
