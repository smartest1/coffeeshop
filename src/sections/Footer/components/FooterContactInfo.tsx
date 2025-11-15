export type FooterContactInfoProps = {
  href: string;
  iconClassName: string;
  title: string;
  content: React.ReactNode;
};

export const FooterContactInfo = (props: FooterContactInfoProps) => {
  return (
    <div className="box-border caret-transparent gap-x-[15px] flex flex-col justify-center gap-y-[15px] text-center md:flex-row md:justify-normal md:text-start">
      <div className="box-border caret-transparent text-center md:text-start">
        <a
          href={props.href}
          className="text-red-700 box-border caret-transparent text-center md:text-start hover:text-white hover:border-white"
        >
          <i className={props.iconClassName}></i>
        </a>
      </div>
      <div className="box-border caret-transparent text-center mt-[5px] md:text-start">
        <h6 className="text-white text-sm font-semibold box-border caret-transparent leading-[21px] mt-[-4.9px] text-center md:text-xl md:leading-[30px] md:mt-[-7px] md:text-start">
          {props.title}
        </h6>
        {props.content}
      </div>
    </div>
  );
};
