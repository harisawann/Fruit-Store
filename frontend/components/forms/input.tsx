import type { ComponentProps } from "react";
import { cn } from "@/utils/cn";
import { controlClass } from "./control";

/** Text input. Email, phone, URL and password fields stay left-to-right on Urdu pages (see globals.css). */
export function Input({ className, type = "text", ...props }: ComponentProps<"input">) {
  const ltrOnly = ["email", "tel", "url", "number", "password"].includes(type);
  return <input type={type} dir={ltrOnly ? undefined : "auto"} className={cn(controlClass, "h-11", className)} {...props} />;
}
