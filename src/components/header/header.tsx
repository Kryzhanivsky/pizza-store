import { NavLink } from "../nav-link/nav-link";

export const Header: React.FC = () => {
  return (
    <header className="absolute top-0 left-0 flex h-16 w-full items-center justify-between bg-black p-4 text-white">
      <h1 className="text-xl font-bold uppercase">Pizza Store</h1>
      <nav>
        <NavLink href="/orders">Orders</NavLink>
      </nav>
    </header>
  );
};
