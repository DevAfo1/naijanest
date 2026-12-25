import {
  Children,
  createContext,
  isValidElement,
  useContext,
  type ChangeEvent,
  type ReactElement,
  type ReactNode,
} from "react";

type SelectContextValue = {
  value: string;
  onValueChange: (value: string) => void;
  options: ReactNode;
};

const SelectContext = createContext<SelectContextValue | null>(null);

type SelectProps = {
  value: string;
  onValueChange: (value: string) => void;
  children: ReactNode;
};

export function Select({ value, onValueChange, children }: SelectProps) {
  const content = Children.toArray(children).find(
    (child): child is ReactElement<{ children?: ReactNode }> =>
      isValidElement<{ children?: ReactNode }>(child) &&
      child.type === SelectContent,
  );

  return (
    <SelectContext.Provider
      value={{ value, onValueChange, options: content?.props.children }}
    >
      {children}
    </SelectContext.Provider>
  );
}

type SelectTriggerProps = {
  id?: string;
  className?: string;
  children: ReactNode;
};

export function SelectTrigger({ id, className, children }: SelectTriggerProps) {
  const select = useSelectContext();
  const placeholder = Children.toArray(children).find(
    (child): child is ReactElement<{ placeholder?: string }> =>
      isValidElement<{ placeholder?: string }>(child) &&
      child.type === SelectValue,
  )?.props.placeholder;

  const handleChange = (event: ChangeEvent<HTMLSelectElement>) => {
    select.onValueChange(event.target.value);
  };

  return (
    <select
      id={id}
      className={className}
      value={select.value}
      onChange={handleChange}
    >
      <option value="" disabled>
        {placeholder ?? "Select an option"}
      </option>
      {select.options}
    </select>
  );
}

export function SelectValue(_props: { placeholder?: string }) {
  return null;
}

export function SelectContent({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

export function SelectItem({
  value,
  children,
}: {
  value: string;
  children: ReactNode;
}) {
  return <option value={value}>{children}</option>;
}

function useSelectContext() {
  const context = useContext(SelectContext);
  if (!context) {
    throw new Error("Select components must be used within a Select.");
  }
  return context;
}
