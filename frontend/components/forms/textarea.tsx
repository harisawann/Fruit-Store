import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";
import { controlClass } from "./control";

export function Textarea({ className, rows = 5, ...props }: ComponentProps<"textarea">) {
  return <textarea rows={rows} dir="auto" className={cn(controlClass, "py-3", className)} {...props} />;
}
