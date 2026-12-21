"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useApi, useAuth } from "@/lib/hooks";
import { t } from "@/lib/i18n";

export default function Reviews({ slug }) {
  const { user } = useAuth();
  const { data, mutate } = useApi(`/reviews/${slug}`);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  async function submit(e) {
    e.preventDefault();
    try {
      await api(`/reviews/${slug}`, { method: "POST", auth: true, body: { rating, comment } });
      setComment(""); mutate(); toast.success(t("Review saved"));
    } catch (err) { toast.error(t(err.message)); }
  }

  return (
    <section className="mx-auto max-w-3xl space-y-3 px-4 py-8">
      <h2 className="section-title">{t("Reviews")}</h2>
      {data?.length === 0 && <p>{t("No reviews yet.")}</p>}
      {data?.map((r) => <div key={r._id} className="border-b border-base-300 pb-2"><b>{r.name}</b> <span className="text-secondary">{"★".repeat(r.rating)}</span><p className="text-sm">{r.comment}</p></div>)}
      {user?.role === "customer" && (
        <form onSubmit={submit} className="flex flex-wrap gap-2">
          <select className="select w-24" value={rating} onChange={(e) => setRating(Number(e.target.value))} aria-label={t("Rating")}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}</select>
          <input className="input min-w-0 flex-1" required maxLength={500} value={comment} onChange={(e) => setComment(e.target.value)} placeholder={t("Write a review")} />
          <button className="btn btn-brand">{t("Submit review")}</button>
        </form>
      )}
    </section>
  );
}
