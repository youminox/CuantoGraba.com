import AmazonButton from "@/components/AmazonButton";
import type { AmazonProductRecommendation } from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  return (
    <div
      className={`tech-card spot border-slate-200/90 bg-white ${
        compact ? "p-4" : "p-5 sm:p-6"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-bold text-amber-800 border border-amber-200/80">
          {product.badge}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
          Amazon Afiliados
        </span>
      </div>

      <h3 className={`mt-3 font-display font-extrabold text-slate-900 ${compact ? "text-base" : "text-lg sm:text-xl"}`}>
        {product.title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{product.subtitle}</p>

      {product.features && product.features.length > 0 && (
        <ul className="mt-3.5 space-y-1.5 text-xs sm:text-sm text-slate-700">
          {product.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#10b981]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 pt-3 border-t border-slate-100">
        <AmazonButton
          spec={{
            queryES: product.queryES,
            queryUS: product.queryUS,
            asinES: product.asinES,
            asinUS: product.asinUS,
          }}
          label={product.ctaLabel}
          compact={compact}
          trackCategory={product.cluster}
          trackTitle={product.title}
        />
      </div>
    </div>
  );
}
