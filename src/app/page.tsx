import { pizzas } from "@/assets/pizzas";
import ProductCard from "@/components/product-card/product-card";

const HomePage = () => {
  const pizzaCards = pizzas.map((pizza, index) => <ProductCard item={pizza} key={index} />);

  return (
    <section className="grid w-full grid-cols-1 gap-4 p-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {pizzaCards}
    </section>
  );
};

export default HomePage;
