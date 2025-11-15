export type TestimonialCardProps = {
  quote: string;
  author: string;
  role: string;
};

export const TestimonialCard = (props: TestimonialCardProps) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg">
      <div className="text-amber-600 text-4xl mb-4">"</div>
      <p className="text-gray-700 text-lg mb-6 leading-relaxed">{props.quote}</p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
          {props.author.charAt(0)}
        </div>
        <div>
          <p className="font-bold text-amber-900">{props.author}</p>
          <p className="text-gray-600 text-sm">{props.role}</p>
        </div>
      </div>
    </div>
  );
};
