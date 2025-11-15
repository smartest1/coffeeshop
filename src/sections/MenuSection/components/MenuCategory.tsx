export type MenuCategoryProps = {
  categoryName: string;
  items: Array<{
    name: string;
    price: string;
    description?: string;
  }>;
  containerVariant: string;
  titleVariant: string;
};

export const MenuCategory = (props: MenuCategoryProps) => {
  return (
    <div
      className={`absolute box-border caret-transparent shrink-0 max-w-full w-full mt-10 px-5 left-0 md:w-6/12 ${props.containerVariant}`}
    >
      <div className="box-border caret-transparent border border-stone-300 px-5 py-10 rounded-[10px] border-dashed md:px-10">
        <h3
          className={`text-white text-[22px] font-semibold items-center box-border caret-transparent gap-x-[15px] flex leading-[28.116px] mt-[-4.84px] gap-y-[15px] text-center text-nowrap mb-5 md:text-3xl md:leading-[38.34px] md:mt-[-6.6px] before:accent-auto before:bg-red-700 before:box-border before:caret-transparent before:text-white before:block before:text-[22px] before:not-italic before:normal-nums before:font-semibold before:h-0.5 before:tracking-[normal] before:leading-[28.116px] before:list-outside before:list-disc before:pointer-events-auto before:text-center before:indent-[0px] before:normal-case before:text-nowrap before:visible before:w-full before:border-separate before:font-oswald before:md:text-3xl before:md:leading-[38.34px] after:accent-auto after:bg-red-700 after:box-border after:caret-transparent after:text-white after:block after:text-[22px] after:not-italic after:normal-nums after:font-semibold after:h-0.5 after:tracking-[normal] after:leading-[28.116px] after:list-outside after:list-disc after:pointer-events-auto after:text-center after:indent-[0px] after:normal-case after:text-nowrap after:visible after:w-full after:border-separate after:font-oswald after:md:text-3xl after:md:leading-[38.34px] ${props.titleVariant}`}
        >
          {props.categoryName}
        </h3>
        {props.items.map((item, index) => {
          const isLastItem = index === props.items.length - 1;
          const itemMarginClass = isLastItem ? "" : "mb-[25px]";

          return (
            <div
              key={index}
              className={`box-border caret-transparent ${itemMarginClass}`}
            >
              <div className="box-border caret-transparent gap-x-[15px] flex justify-between gap-y-[5px]">
                <h4 className="text-white text-base font-medium box-border caret-transparent gap-x-[15px] flex leading-[21.328px] min-h-[auto] min-w-[auto] gap-y-[15px] text-wrap w-full mb-1 md:text-xl md:leading-[26.66px] md:min-h-0 md:min-w-0 md:text-nowrap after:accent-auto after:border-b-stone-300 after:box-border after:caret-transparent after:text-white after:hidden after:text-base after:not-italic after:normal-nums after:font-medium after:tracking-[normal] after:leading-[21.328px] after:list-outside after:list-disc after:pointer-events-auto after:relative after:text-start after:indent-[0px] after:normal-case after:text-wrap after:visible after:w-full after:border-t-white after:border-b-2 after:border-x-white after:border-separate after:-top-1.5 after:font-oswald after:md:block after:md:text-xl after:md:leading-[26.66px] after:md:text-nowrap">
                  {item.name}
                </h4>
                <h4 className="text-yellow-500 text-base font-medium box-border caret-transparent leading-[21.328px] min-h-[auto] min-w-[auto] mb-1 md:text-xl md:leading-[26.66px] md:min-h-0 md:min-w-0">
                  {item.price}
                </h4>
              </div>
              {item.description && (
                <p className="text-stone-300 text-sm box-border caret-transparent leading-[24.5px] mb-[-7.7px]">
                  {item.description}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
