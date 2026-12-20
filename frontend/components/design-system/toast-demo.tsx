"use client";

import { toast } from "sonner";
import { Button } from "@/components/common/button";

export function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="outline" onClick={() => toast.success("Added to cart")}>Success toast</Button>
      <Button variant="outline" onClick={() => toast.error("Payment failed. Please try again.")}>Error toast</Button>
      <Button variant="outline" onClick={() => toast("Your order is on its way")}>Neutral toast</Button>
    </div>
  );
}
