import {
  createContext,
  useContext,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";

type RadioGroupContextValue = {
  name: string;
  value: string;
  onValueChange: (value: string) => void;
};

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

type RadioGroupProps = {
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
  children: ReactNode;
};

export function RadioGroup({
  value,
  onValueChange,
  className,
  children,
}: RadioGroupProps) {
  const name = useId();

  return (
    <RadioGroupContext.Provider value={{ name, value, onValueChange }}>
      <div role="radiogroup" className={className}>
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

type RadioGroupItemProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "name" | "checked" | "onChange"
> & {
  value: string;
};

export function RadioGroupItem({ value, ...props }: RadioGroupItemProps) {
  const group = useContext(RadioGroupContext);
  if (!group) {
    throw new Error("RadioGroupItem must be used within a RadioGroup.");
  }

  return (
    <input
      {...props}
      type="radio"
      name={group.name}
      value={value}
      checked={group.value === value}
      onChange={() => group.onValueChange(value)}
    />
  );
}
