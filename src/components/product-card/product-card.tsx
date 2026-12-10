import Image from "next/image";

interface IPizzaCardProps {
  item: Pizza;
}

const PizzaCard: React.FC<IPizzaCardProps> = ({ item }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-md bg-orange-50 p-3 shadow">
      <Image
        src={item.image}
        alt={item.name}
        width={360}
        height={200}
        loading="eager"
        className="rounded-md"
      />
      <h2 className="text-xl font-bold">{item.name}</h2>
      <p>{item.description}</p>
      <button className="rounded-md bg-orange-500 px-4 py-2 font-bold text-white">
        Add to orders
      </button>
    </div>
  );
};

export default PizzaCard;
