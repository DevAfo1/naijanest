import type { HTMLAttributes, ReactNode } from "react";

type Props<T extends HTMLElement> = HTMLAttributes<T> & { children: ReactNode };

export function Card({ children, ...props }: Props<HTMLDivElement>) {
  return <div {...props}>{children}</div>;
}

export function CardHeader({ children, ...props }: Props<HTMLDivElement>) {
  return <div {...props}>{children}</div>;
}

export function CardTitle({ children, ...props }: Props<HTMLHeadingElement>) {
  return <h3 {...props}>{children}</h3>;
}

export function CardContent({ children, ...props }: Props<HTMLDivElement>) {
  return <div {...props}>{children}</div>;
}
