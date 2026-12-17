"use client";

import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import type { OrderErrors, OrderFields } from "@/lib/validation";

/**
 * The only fields of the COD order form (CDC §3, D-05/D-22):
 * full name, phone (WhatsApp), city, delivery address.
 */
type FieldProps = {
  label: string;
  /** Optional Arabic label shown beside the French one (French pages, D-30). */
  labelAr?: string;
  error?: string;
} & InputHTMLAttributes<HTMLInputElement>;

function Field({ label, labelAr, error, id: customId, className = "", ...input }: FieldProps) {
  const autoId = useId();
  const id = customId ?? autoId;
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-sm font-semibold">
        {label}
        {labelAr ? (
          <span lang="ar" dir="rtl" className="font-semibold text-muted">
            {labelAr}
          </span>
        ) : null}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`mt-2 block h-13 w-full rounded-2xl border bg-bg/60 px-4 text-base text-text transition-[border-color,box-shadow] outline-none placeholder:text-muted/70 focus:border-accent focus:shadow-[0_0_0_4px_var(--color-accent-soft)] ${
          error ? "border-red-400/70" : "border-line-strong"
        } ${className}`}
        {...input}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-red-400">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Group({ step, title, children }: { step: number; title: string; children: ReactNode }) {
  return (
    <fieldset className="space-y-4">
      <legend className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.14em] uppercase">
        <span className="inline-flex size-7 items-center justify-center rounded-full bg-accent-soft text-[0.6875rem] text-accent">
          {step}
        </span>
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

type CodFieldsProps = {
  values: OrderFields;
  errors: OrderErrors;
  onChange: (field: keyof OrderFields, value: string) => void;
  /** Focus target for "Commander maintenant". */
  nameInputId?: string;
};

export function CodFields({ values, errors, onChange, nameInputId }: CodFieldsProps) {
  const { t } = useI18n();
  const { labels, altLabels, placeholders } = t.form;
  return (
    <div className="space-y-8">
      <Group step={1} title={t.form.contactGroup}>
        <Field
          label={labels.name}
          labelAr={altLabels.name}
          name="name"
          id={nameInputId}
          autoComplete="name"
          placeholder={placeholders.name}
          value={values.name}
          error={errors.name}
          onChange={(e) => onChange("name", e.target.value)}
        />
        <Field
          label={labels.phone}
          labelAr={altLabels.phone}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          // Phone numbers read left to right, also on Arabic pages.
          dir="ltr"
          className="rtl:text-right"
          placeholder={placeholders.phone}
          value={values.phone}
          error={errors.phone}
          onChange={(e) => onChange("phone", e.target.value)}
        />
      </Group>
      <Group step={2} title={t.form.deliveryGroup}>
        <Field
          label={labels.city}
          labelAr={altLabels.city}
          name="city"
          autoComplete="address-level2"
          placeholder={placeholders.city}
          value={values.city}
          error={errors.city}
          onChange={(e) => onChange("city", e.target.value)}
        />
        <Field
          label={labels.address}
          labelAr={altLabels.address}
          name="address"
          autoComplete="street-address"
          placeholder={placeholders.address}
          value={values.address}
          error={errors.address}
          onChange={(e) => onChange("address", e.target.value)}
        />
      </Group>
    </div>
  );
}
