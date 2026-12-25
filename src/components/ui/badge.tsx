import type { HTMLAttributes, ReactNode } from "react";

type Props = HTMLAttributes<HTMLSpanElement> & { children: ReactNode };

export function Badge({ children, ...props }: Props) {
  return <span {...props}>{children}</span>;
}
