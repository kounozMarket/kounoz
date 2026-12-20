"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { useI18n } from "@/i18n/client";
import { trackEvent } from "@/lib/fpixel";
import { validateOrder, type OrderErrors, type OrderFields } from "@/lib/validation";

const EMPTY: OrderFields = { name: "", phone: "", city: "", address: "" };

export type OrderItem = { id: string; qty: number };

/**
 * COD order form state + submission to /api/commande (D-28).
 * On success the browser goes to /merci/[id]?cle=<order_key> (in the page's language).
 */
export function useCodForm({ getItems, onSuccess }: { getItems: () => OrderItem[]; onSuccess?: () => void }) {
  const router = useRouter();
  const { lang, t, href } = useI18n();
  const [values, setValues] = useState<OrderFields>(EMPTY);
  const [errors, setErrors] = useState<OrderErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [message, setMessage] = useState<string | null>(null);
  const startedAt = useRef<number | null>(null);
  const requestId = useRef<string | null>(null);

  function onChange(field: keyof OrderFields, value: string) {
    startedAt.current ??= Date.now();
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
    if (message) setMessage(null);
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status !== "idle") return;
    const form = e.currentTarget;

    const next = validateOrder(values, t.validation);
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setMessage(null);
    requestId.current ??= crypto.randomUUID();
    const items = getItems();
    try {
      const res = await fetch("/api/commande", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: values,
          items,
          website: (form.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "",
          startedAt: startedAt.current,
          requestId: requestId.current,
          lang,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.orderId) {
        if (data.fields) setErrors(data.fields);
        setMessage(data.error ?? t.form.genericError);
        setStatus("idle");
        requestId.current = null;
        return;
      }
      setStatus("success");
      trackEvent("Purchase", {
        content_ids: items.map((item) => item.id),
        content_type: "product",
        num_items: items.reduce((sum, item) => sum + item.qty, 0),
        currency: "MAD",
        order_id: data.orderId,
      });
      onSuccess?.();
      router.push(href(`/merci/${data.orderId}?cle=${encodeURIComponent(data.orderKey)}`));
    } catch {
      setMessage(t.form.networkError);
      setStatus("idle");
    }
  }

  return { values, errors, status, message, onChange, onSubmit };
}
