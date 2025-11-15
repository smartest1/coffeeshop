import { OpeningHoursCard } from "@/sections/OpeningHoursSection/components/OpeningHoursCard";
import { OrderNowCard } from "@/sections/OpeningHoursSection/components/OrderNowCard";

export const OpeningHoursSection = () => {
  return (
    <section className="relative bg-black box-border caret-transparent">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1140px]">
        <div className="items-center box-border caret-transparent gap-x-2 flex flex-wrap justify-center gap-y-2 -mx-3">
          <div className="box-border caret-transparent shrink-0 max-w-full w-full px-3 md:w-auto">
            <OpeningHoursCard />
          </div>
          <OrderNowCard />
        </div>
      </div>
    </section>
  );
};
