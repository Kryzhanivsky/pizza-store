import Link, { type LinkProps } from "next/link";
import type { ComponentProps } from "react";
import { twMerge } from "tailwind-merge";

type NavLinkProps = LinkProps & Omit<ComponentProps<"a">, "href">;

export const NavLink: React.FC<NavLinkProps> = ({ children, className, ...props }) => {
  return (
    <Link
      className={twMerge("rounded-md bg-white px-2 py-2 font-bold text-black uppercase", className)}
      {...props}
    >
      {children}
    </Link>
  );
};
