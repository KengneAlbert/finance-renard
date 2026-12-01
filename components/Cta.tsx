import { CHECKOUT_URL } from "@/lib/data";
import { getPrices, type Prices } from "@/lib/price";

type Variant = "gold" | "dark" | "ghost";

export function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function CtaButton({
  label = "Obtenir le livre",
  variant = "gold",
  href = CHECKOUT_URL,
  small = false,
  external = false,
}: { label?: string; variant?: Variant; href?: string; small?: boolean; external?: boolean }) {
  return (
    <a
      href={href}
      className={`btn btn-${variant}${small ? " btn-sm" : ""}`}
      data-magnetic
      {...(href === CHECKOUT_URL ? { "data-checkout": "" } : {})}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="btn-label">{label}</span>
      <span className="ico"><Arrow /></span>
    </a>
  );
}

/* Les trois devises sont dans la page ; le CSS n'en montre qu'une, selon html[data-cur] posé par Motion.tsx. */
function Amount({ p }: { p: Prices }) {
  return (
    <>
      <span className="cur cur-fcfa">{p.fcfa}</span>
      <span className="cur cur-eur">{p.eur}</span>
      <span className="cur cur-usd">{p.usd}</span>
    </>
  );
}

export async function Price({ big = false }: { big?: boolean }) {
  const { price, old } = await getPrices();
  return (
    <p className={`price${big ? " price-big" : ""}`}>
      {old && <s><Amount p={old} /></s>}
      <strong><Amount p={price} /></strong>
      {big && <small className="price-ref">Environ, soit {price.fcfa}</small>}
    </p>
  );
}

/* Bandeau d'appel à l'action placé entre deux sections, avec un message propre au contexte. */
export function CtaBand({ line, label, variant = "gold" }: { line: React.ReactNode; label: string; variant?: Variant }) {
  return (
    <div className="cta-band" data-reveal>
      <p className="cta-line">{line}</p>
      <div className="cta-side">
        <CtaButton label={label} variant={variant} />
        <Price />
      </div>
    </div>
  );
}
