export type MenuItemProps = {
  name: string;
  description: string;
  price: string;
  image: string;
};

export const MenuItem = (props: MenuItemProps) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 duration-300">
      <div className="h-48 bg-gradient-to-br from-amber-200 to-orange-200 flex items-center justify-center text-6xl">
        {props.image}
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-amber-900">{props.name}</h3>
          <span className="text-xl font-bold text-amber-600">{props.price}</span>
        </div>
        <p className="text-gray-600">{props.description}</p>
      </div>
    </div>
  );
};
