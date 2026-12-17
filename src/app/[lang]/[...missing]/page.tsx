import { notFound } from "next/navigation";

/** Any unknown path (e.g. /ar/xyz, or /xyz rewritten to /fr/xyz) → localized 404. */
export default function Missing() {
  notFound();
}
