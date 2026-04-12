import { ComponentChildren } from "preact";

type ButtonProps = {
  children: ComponentChildren;
  className?: string;
  onClick?: (e: MouseEvent) => void;
};

export default function Button({ children, className = "", onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={
        "inline-flex items-center px-3 py-1.5 rounded-md text-sm font-medium shadow-sm transition-colors " +
        "bg-zinc-800 text-white hover:bg-zinc-700 focus:outline-none " +
        className
      }
    >
      {children}
    </button>
  );
}
