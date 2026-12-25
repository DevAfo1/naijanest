import type { LabelHTMLAttributes, ReactNode } from "react";

type Props = LabelHTMLAttributes<HTMLLabelElement> & { children: ReactNode };

export function Label({ children, ...props }: Props) {
  return <label {...props}>{children}</label>;
}
