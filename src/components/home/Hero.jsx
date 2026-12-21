"use client";
import Link from "next/link";
import ProductImage from "@/components/ProductImage";
import { useApi } from "@/lib/hooks";
import { t, pname } from "@/lib/i18n";
import { taka } from "@/lib/utils";

const points = ["Cash on delivery", "All 64 districts", "Hand-picked"];

export default function Hero() {
  const { data } = useApi("/products/featured");
  const picks = data?.slice(0, 3) || [];
  return (
    <section className="border-b border-base-300 bg-base-200">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20">
        <div>
          <h1 className="font-heading text-4xl font-bold leading-tight text-primary lg:text-6xl">{t("Pure food, straight from the farm")}</h1>
          <p className="mt-4 max-w-md text-lg">{t("Honey, ghee and spices from farms we visit ourselves.")}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/shop" className="btn btn-primary btn-lg">{t("Shop Now")}</Link>
            <Link href="/pre-order" className="btn btn-outline btn-primary btn-lg">{t("Pre-order Now")}</Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            {points.map((p) => <li key={p}>✓ {t(p)}</li>)}
          </ul>
        </div>
        <div className="grid grid-cols-3 items-end gap-3">
          {picks.map((p, i) => (
            <Link key={p._id} href={`/product/${p.slug}`} className={`overflow-hidden rounded-box bg-base-100 ${i === 1 ? "mb-8" : ""}`}>
              <div className="aspect-[3/4]"><ProductImage product={p} /></div>
              <p className="truncate px-2 pt-2 text-sm font-semibold">{pname(p)}</p>
              <p className="px-2 pb-2 text-sm text-primary">{taka(p.price)}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
