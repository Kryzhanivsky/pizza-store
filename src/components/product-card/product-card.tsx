"use client";

import Image from "next/image";
import { Button } from "../button/button";
import { useState } from "react";

interface IPizzaCardProps {
  item: Pizza;
}

const PizzaCard: React.FC<IPizzaCardProps> = ({ item }) => {
  const [size, setSize] = useState<PizzaSize>(item.sizes[0]);

  const indredients = item.ingredients.join(", ");

  const onChangeSize = (size: PizzaSize) => () => setSize(size);

  const sizeBtns = item.sizes.map((data, index) => (
    <Button onClick={onChangeSize(data)} key={index} active={data.size === size.size}>
      {data.size}
    </Button>
  ));

  return (
    <div className="flex flex-col items-center gap-4 rounded-md bg-white p-6 shadow">
      <Image
        src={item.image}
        alt={item.name}
        width={360}
        height={200}
        loading="eager"
        className="h-50 w-90 rounded-md"
      />

      <div className="flex flex-1 flex-col gap-2">
        <h2 className="w-full text-center text-xl font-bold uppercase">{item.name}</h2>
        <p className="italic">{item.description}</p>
        <p className="w-full text-sm font-bold opacity-90">{indredients}</p>
      </div>

      <div className="flex w-full items-center justify-between">
        <p className="text-xl">
          Weight: <span className="font-bold">{size.weight}g</span>
        </p>
        <p className="text-xl font-bold">
          {size.price} {item.currency}
        </p>
      </div>

      <div className="flex w-full items-center justify-between">
        <div>{sizeBtns}</div>
        <Button>Add to orders</Button>
      </div>
    </div>
  );
};

export default PizzaCard;
