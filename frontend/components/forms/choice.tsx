import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/utils/cn";

interface ChoiceProps extends Omit<ComponentProps<"input">, "type" | "children"> {
  label: ReactNode;
  description?: ReactNode;
}

function Choice({ type, label, description, className, ...props }: ChoiceProps & { type: "checkbox" | "radio" }) {
  return (
    <label className={cn("flex cursor-pointer items-start gap-3 rounded-lg py-1", className)}>
      <input type={type} className="mt-1 size-5 shrink-0 cursor-pointer accent-forest" {...props} />
      <span>
        <span className="block font-medium text-ink">{label}</span>
        {description && <span className="block text-sm text-muted">{description}</span>}
      </span>
    </label>
  );
}

export function Checkbox(props: ChoiceProps) {
  return <Choice type="checkbox" {...props} />;
}

/** Use several with the same `name`, e.g. payment methods at checkout. */
export function Radio(props: ChoiceProps) {
  return <Choice type="radio" {...props} />;
}
