import { TestimonialCarousel } from "@/sections/TestimonialsSection/components/TestimonialCarousel";
import { CarouselPagination } from "@/sections/TestimonialsSection/components/CarouselPagination";

export const TestimonialsSection = () => {
  return (
    <section className="bg-black box-border caret-transparent py-20 md:py-[120px]">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-3 md:max-w-[1140px]">
        <div className="relative box-border caret-transparent text-center z-[2] mb-[33px] md:mb-[53px]">
          <h2 className="text-white text-[28px] font-bold box-border caret-transparent leading-[36.4px] mt-[-6.44px] mb-[15px] md:text-4xl md:leading-[45px] md:mt-[-8.28px]">
            CUSTOMER
            <span className="text-red-700 text-[28px] box-border caret-transparent leading-[36.4px] font-oswald md:text-4xl md:leading-[45px]">
              {" "}
              FEEDBACK
            </span>
          </h2>
        </div>
        <div className="relative box-border caret-transparent flex-wrap text-center -mx-3">
          <TestimonialCarousel />
          <CarouselPagination />
        </div>
      </div>
    </section>
  );
};
