type PizzaTag = "vegetarian" | "classic" | "meat" | "spicy" | "bestseller" | "new";

type Currency = "UAH" | "USD" | "EUR" | "PLN";

interface PizzaSize {
  size: number; // diameter, cm
  weight: number; // grams
  price: number; // in the pizza's currency
}

interface Pizza {
  id: number;
  name: string;
  description: string;
  ingredients: string[];
  image: string; // image URL
  sizes: PizzaSize[];
  currency: Currency;
  tags: PizzaTag[];
  isSpicy: boolean;
  isAvailable: boolean;
}
