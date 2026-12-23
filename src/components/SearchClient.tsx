"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CLUSTERS } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function SearchClient({ items }: { items: ArticleCardDTO[] }) {
  const [query, setQuery] = useState("");
  const [clusterFilter, setClusterFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState<"all" | "transactional" | "informational">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (clusterFilter !== "all" && it.cluster !== clusterFilter) return false;
      if (typeFilter !== "all" && it.type !== typeFilter) return false;
      if (!q) return true;
      return (
        it.title.toLowerCase().includes(q) ||
        it.primaryKeyword.toLowerCase().includes(q) ||
        it.metaDescription.toLowerCase().includes(q)
      );
    });
  }, [items, query, clusterFilter, typeFilter]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="grid gap-3 md:grid-cols-[1fr_240px_190px]">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar modelo, marca o tema (ej: Tapo C225, WD Purple, microSD, NVR...)"
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:border-[#0ea5e9] focus:outline-none"
          />
          <select
            value={clusterFilter}
            onChange={(e) => setClusterFilter(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800"
          >
            <option value="all">Todas las categorías</option>
            {CLUSTERS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.icon} {c.shortName}
              </option>
            ))}
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as "all" | "transactional" | "informational")}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800"
          >
            <option value="all">Todos los tipos</option>
            <option value="transactional">Comparativas y Análisis</option>
            <option value="informational">Guías Técnicas</option>
          </select>
        </div>
        <p className="font-mono text-xs text-slate-500">
          Mostrando <strong>{filtered.length}</strong> de {items.length} artículos publicados.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 48).map((art) => (
          <Link
            key={art.slug}
            href={`/${art.slug}/`}
            className="tech-card spot flex flex-col p-5"
          >
            <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase">
              <span
                className={
                  art.type === "transactional"
                    ? "font-bold text-amber-700"
                    : "font-bold text-emerald-700"
                }
              >
                {art.type === "transactional" && art.transactionalSubtype
                  ? SUBTYPE_LABELS[art.transactionalSubtype]
                  : "Guía Técnica"}
              </span>
              <span className="text-slate-400">{art.readTime}</span>
            </div>
            <h2 className="mt-2.5 font-display text-base font-extrabold text-slate-900">
              {art.title}
            </h2>
            <p className="mt-1.5 flex-1 text-xs text-slate-600 line-clamp-3">
              {art.metaDescription}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
