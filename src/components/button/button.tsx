import { ButtonHTMLAttributes, DetailedHTMLProps } from "react";
import { ClassNameValue, twMerge } from "tailwind-merge";

interface IButtonProps extends DetailedHTMLProps<
  ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> {
  active?: boolean;
}

const btnStyles: Record<string, ClassNameValue> = {
  static:
    "rounded-md border-2 border-orange-500 px-4 py-2 font-bold text-orange-500 uppercase transition-all hover:bg-orange-500 hover:text-white",
  active:
    "rounded-md px-4 py-2 font-bold bg-orange-500 text-white border-2 border-orange-500 uppercase transition-all hover:bg-orange-500 hover:text-white",
};

export const Button: React.FC<IButtonProps> = ({
  children,
  className,
  active = false,
  ...props
}) => {
  return (
    <button className={twMerge(active ? btnStyles.active : btnStyles.static, className)} {...props}>
      {children}
    </button>
  );
};
