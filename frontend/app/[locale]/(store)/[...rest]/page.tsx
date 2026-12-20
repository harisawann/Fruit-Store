import { notFound } from "next/navigation";

/** Any URL that matches no real page lands here and shows the styled 404 (not-found.tsx). */
export default function CatchAll() {
  notFound();
}
