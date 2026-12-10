import { pizzas } from "@/assets/pizzas";
import ProductCard from "@/components/product-card/product-card";

const HomePage = () => {
  const pizzaCards = pizzas.map((pizza, index) => <ProductCard item={pizza} key={index} />);

  return <section className="flex flex-col gap-4 p-4">{pizzaCards}</section>;
};

export default HomePage;
