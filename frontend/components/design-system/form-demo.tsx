"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/common/button";
import { Checkbox } from "@/components/forms/choice";
import { Field } from "@/components/forms/field";
import { Input } from "@/components/forms/input";
import { Select } from "@/components/forms/select";
import { Textarea } from "@/components/forms/textarea";
import { format } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { useT } from "@/i18n/provider";

/** Validation rules with translated messages. Real forms (checkout, contact) follow this pattern; the server re-validates everything. */
export function createDemoSchema(t: Dictionary) {
  return z.object({
    name: z.string().trim().min(1, t.validation.required),
    email: z.string().trim().min(1, t.validation.required).pipe(z.email(t.validation.email)),
    phone: z.string().trim().regex(/^\+?[0-9\s-]{10,15}$/, t.validation.phone),
    topic: z.string(),
    message: z.string().trim().min(10, format(t.validation.minLength, { min: 10 })),
    updates: z.boolean(),
  });
}

type DemoValues = z.infer<ReturnType<typeof createDemoSchema>>;

export function FormDemo() {
  const t = useT();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DemoValues>({
    resolver: zodResolver(createDemoSchema(t)),
    defaultValues: { name: "", email: "", phone: "", topic: "order", message: "", updates: false },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 600)); // pretend to call the API
    toast.success(t.forms.demoSuccess);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2" aria-label="Demo form">
      <Field label={t.forms.name} required error={errors.name?.message}>
        {(c) => <Input autoComplete="name" {...c} {...register("name")} />}
      </Field>
      <Field label={t.forms.email} required error={errors.email?.message}>
        {(c) => <Input type="email" autoComplete="email" {...c} {...register("email")} />}
      </Field>
      <Field label={t.forms.phone} required hint="+92 300 1234567" error={errors.phone?.message}>
        {(c) => <Input type="tel" autoComplete="tel" {...c} {...register("phone")} />}
      </Field>
      <Field label="Topic">
        {(c) => (
          <Select {...c} {...register("topic")}>
            <option value="order">Order</option>
            <option value="delivery">Delivery</option>
            <option value="quality">Quality complaint</option>
          </Select>
        )}
      </Field>
      <Field label={t.forms.message} required error={errors.message?.message} className="sm:col-span-2">
        {(c) => <Textarea {...c} {...register("message")} />}
      </Field>
      <div className="sm:col-span-2">
        <Checkbox label="Send me offers and updates" {...register("updates")} />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" loading={isSubmitting}>
          {t.forms.send}
        </Button>
      </div>
    </form>
  );
}
