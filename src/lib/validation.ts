/**
 * COD order form validation (CDC §3 fields). Messages come from the current
 * language's dictionary (`t.validation`), on the client and on the server.
 * Phone: Moroccan mobile/fixed numbers — 0[5-7]XXXXXXXX, or +212 / 00212 / 212
 * followed by [5-7]XXXXXXXX. Spaces, dots and dashes are ignored.
 */
export type OrderFields = { name: string; phone: string; city: string; address: string };
export type OrderErrors = Partial<Record<keyof OrderFields, string>>;
export type ValidationMessages = Record<keyof OrderFields, string>;

export function normalizePhone(value: string): string | null {
  // Arabic-Indic digits (٠-٩) typed on an Arabic keyboard count as 0-9.
  const latin = value.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
  const digits = latin.replace(/[\s.\-()]/g, "");
  const m = digits.match(/^(?:\+212|00212|212|0)([5-7]\d{8})$/);
  return m ? `+212${m[1]}` : null;
}

export function validateOrder(f: OrderFields, messages: ValidationMessages): OrderErrors {
  const errors: OrderErrors = {};
  if (f.name.trim().length < 2) errors.name = messages.name;
  if (!normalizePhone(f.phone)) errors.phone = messages.phone;
  if (f.city.trim().length < 2) errors.city = messages.city;
  if (f.address.trim().length < 5) errors.address = messages.address;
  return errors;
}
