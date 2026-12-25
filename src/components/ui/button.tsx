import {
  Children,
  cloneElement,
  isValidElement,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  size?: "default" | "lg";
  variant?: "default" | "outline";
  children: ReactNode;
};

export function Button({
  asChild = false,
  children,
  className,
  size = "default",
  variant = "default",
  ...props
}: Props) {
  const classes = cn(
    "inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
    size === "default" && "h-10 px-4 py-2",
    size === "lg" && "h-11 px-8",
    variant === "outline" && "border bg-transparent",
    className,
  );

  if (asChild) {
    const child = Children.only(children);
    if (!isValidElement<{ className?: string }>(child)) {
      throw new Error("Button with asChild requires a single React element.");
    }

    return cloneElement(child, {
      className: cn(classes, child.props.className),
    });
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
