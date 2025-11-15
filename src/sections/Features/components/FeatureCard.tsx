export type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
};

export const FeatureCard = (props: FeatureCardProps) => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
      <div className="text-5xl mb-4">{props.icon}</div>
      <h3 className="text-2xl font-bold text-amber-900 mb-3">{props.title}</h3>
      <p className="text-gray-600 leading-relaxed">{props.description}</p>
    </div>
  );
};
