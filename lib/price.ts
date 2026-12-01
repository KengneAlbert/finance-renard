import { FCFA_PER_EUR, OLD_PRICE_FCFA, PRICE_FCFA, USD_PER_EUR_FALLBACK } from "@/lib/data";

export type Prices = { fcfa: string; eur: string; usd: string };

const nbsp = (s: string) => s.replace(/[  ]/g, " ");
const whole = (n: number) => nbsp(new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(n));
const cents = (n: number) => nbsp(new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n));

/* Taux euro → dollar de la Banque centrale européenne, rafraîchi une fois par jour.
   Si la source ne répond pas, on garde le dernier taux connu noté dans lib/data.ts. */
async function usdPerEur(): Promise<number> {
  try {
    const res = await fetch("https://api.frankfurter.dev/v1/latest?base=EUR&symbols=USD", {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(5000),
    });
    const rate = Number((await res.json())?.rates?.USD);
    if (res.ok && rate > 0.5 && rate < 2) return rate;
  } catch {}
  return USD_PER_EUR_FALLBACK;
}

function convert(fcfa: number, rate: number): Prices {
  const eur = fcfa / FCFA_PER_EUR; // parité fixe du franc CFA avec l'euro
  return { fcfa: `${whole(fcfa)} FCFA`, eur: `${cents(eur)} €`, usd: `${cents(eur * rate)} $` };
}

export async function getPrices(): Promise<{ price: Prices; old: Prices | null }> {
  const rate = await usdPerEur();
  return { price: convert(PRICE_FCFA, rate), old: OLD_PRICE_FCFA ? convert(OLD_PRICE_FCFA, rate) : null };
}
