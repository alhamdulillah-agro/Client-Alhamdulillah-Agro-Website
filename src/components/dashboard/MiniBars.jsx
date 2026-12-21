import { t } from "@/lib/i18n";

export default function MiniBars({ title, rows }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <div className="rounded-box border border-base-300 p-4">
      <h2 className="mb-3 font-heading text-lg font-semibold">{t(title)}</h2>
      {rows.length === 0 && <p>{t("No orders yet.")}</p>}
      {rows.map((r) => (
        <div key={r.label} className="mb-2 text-sm">
          <div className="flex justify-between"><span>{t(r.label)}</span><b>{r.value}</b></div>
          <progress className="progress progress-primary w-full" value={r.value} max={max} />
        </div>
      ))}
    </div>
  );
}
