import { ComponentChildren } from "preact";

type CardProps = {
  children: ComponentChildren;
  className?: string;
};

export default function Card({ children, className = "" }: CardProps) {
  return (
    <div className={"rounded-xl bg-zinc-900 border border-zinc-800 p-4 " + className}>{children}</div>
  );
}
