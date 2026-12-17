import { getI18n } from "@/i18n/server";

/**
 * Visible marker for information the client has not supplied yet.
 * Never replace it with invented content — only with client-provided text.
 */
type ToCompleteProps = {
  /** What is missing, e.g. "Frais de livraison". */
  label: string;
  /** Open question reference in docs/decisions/decisions.md, e.g. "Q-04". */
  question?: string;
};

export async function ToComplete({ label, question }: ToCompleteProps) {
  const { t } = await getI18n();
  return (
    <div
      data-placeholder="client-content"
      className="flex items-start gap-3 rounded-2xl border border-dashed border-accent-line bg-accent-soft/40 px-4 py-3 text-start text-sm text-muted [overflow-wrap:anywhere]"
    >
      <span className="mt-0.5 inline-flex size-5 flex-none items-center justify-center rounded-full bg-accent-soft text-[0.625rem] font-bold text-accent" aria-hidden="true">
        !
      </span>
      <p>
        <span className="font-semibold text-text">{t.toComplete.prefix}</span>
        {label}
        {question ? (
          <span dir="ltr" className="ms-2 inline-block rounded-full border border-line-strong px-1.5 py-px text-[0.625rem] font-semibold tabular-nums">
            {question}
          </span>
        ) : null}
      </p>
    </div>
  );
}
