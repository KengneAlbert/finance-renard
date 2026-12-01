// Deux plateformes de paiement. Swinmo (Mobile Money) est proposée en priorité dans les pays qu'elle couvre,
// Chariow partout ailleurs. Le choix se fait dans le navigateur : voir components/Motion.tsx.
export const SWINMO_URL = process.env.NEXT_PUBLIC_SWINMO_URL
  || "https://finance-renard.swinmo.shop/comment-bien-g-rer-son-argent-vjgu?checkout=true";
export const CHARIOW_URL = process.env.NEXT_PUBLIC_CHARIOW_URL
  || "https://renard.mychariow.co/comment-gerer-son-argent/checkout";
export const SWINMO_COUNTRIES_URL = "https://www.swinmo.shop/supported-countries";
// Lien par défaut (avant détection, ou sans JavaScript).
export const CHECKOUT_URL = SWINMO_URL;

// Pays couverts par Swinmo (codes ISO), d'après swinmo.shop/supported-countries au 1er décembre 2026 :
// Bénin, Burkina Faso, Cameroun, Congo-Brazzaville, Côte d'Ivoire, Gabon, Kenya, Ouganda, RD Congo, Rwanda, Sénégal, Sierra Leone.
export const SWINMO_COUNTRIES = ["BJ", "BF", "CM", "CG", "CI", "GA", "KE", "UG", "CD", "RW", "SN", "SL"];
// Secours quand le pays n'est pas connu (hébergement sans géolocalisation) : fuseaux horaires de ces pays.
// Les navigateurs regroupent souvent les fuseaux voisins (Douala et Libreville deviennent Africa/Lagos, Dakar devient Africa/Abidjan...).
export const SWINMO_TIMEZONES = [
  "Africa/Porto-Novo", "Africa/Ouagadougou", "Africa/Douala", "Africa/Brazzaville", "Africa/Abidjan", "Africa/Libreville",
  "Africa/Nairobi", "Africa/Kampala", "Africa/Kinshasa", "Africa/Lubumbashi", "Africa/Kigali", "Africa/Dakar", "Africa/Freetown",
  "Africa/Lagos", "Africa/Maputo",
];
export const COUNTRY_COOKIE = "fr_cc";
// Prix de référence en FCFA. Il est affiché en euros en Europe et en dollars dans le reste du monde (voir lib/price.ts).
export const PRICE_FCFA = Number(process.env.NEXT_PUBLIC_PRICE_FCFA) || 11998;
export const OLD_PRICE_FCFA = Number(process.env.NEXT_PUBLIC_OLD_PRICE_FCFA) || 0;
export const FCFA_PER_EUR = 655.957; // parité fixe
export const USD_PER_EUR_FALLBACK = 1.0894; // taux BCE du 30 novembre 2026, utilisé si la source en ligne ne répond pas

// Pays où le prix s'affiche en FCFA (zones UEMOA et CEMAC).
export const FCFA_COUNTRIES = ["BJ", "BF", "CI", "GW", "ML", "NE", "SN", "TG", "CM", "CF", "TD", "CG", "GQ", "GA"];
// Pays où le prix s'affiche en euros (Europe et départements français d'outre-mer). Partout ailleurs : dollars.
export const EUR_COUNTRIES = [
  "AD", "AL", "AT", "BA", "BE", "BG", "BY", "CH", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FR", "GB", "GR", "HR", "HU", "IE", "IS",
  "IT", "LI", "LT", "LU", "LV", "MC", "MD", "ME", "MK", "MT", "NL", "NO", "PL", "PT", "RO", "RS", "SE", "SI", "SK", "SM", "UA", "VA", "XK",
  "RE", "GP", "MQ", "GF", "YT",
];
// Secours par fuseau horaire quand le pays n'est pas connu.
export const FCFA_TIMEZONES = [
  "Africa/Abidjan", "Africa/Dakar", "Africa/Bamako", "Africa/Ouagadougou", "Africa/Niamey", "Africa/Lome", "Africa/Porto-Novo",
  "Africa/Bissau", "Africa/Douala", "Africa/Libreville", "Africa/Brazzaville", "Africa/Bangui", "Africa/Ndjamena", "Africa/Malabo",
  "Africa/Lagos",
];
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export type Part = {
  n: number; title: string; chapters: string; hook: string; color: string;
  topics: string[]; video: { title: string; url: string };
};

export const PARTS: Part[] = [
  { n: 1, title: "Comprendre l'argent", chapters: "Chapitres 1 à 7", color: "#B5523B",
    hook: "Pourquoi deux personnes au même salaire n'arrivent pas au même avenir.",
    topics: ["Ce qu'est vraiment l'argent", "Revenus, richesse et patrimoine", "Inflation et perte du pouvoir d'achat", "Faire travailler l'argent"],
    video: { title: "Deux personnes, un même salaire, deux avenirs", url: "https://youtu.be/l_eCdBE9sbI" } },
  { n: 2, title: "Prendre le contrôle de ses finances", chapters: "Chapitres 8 à 15", color: "#1F7A6B",
    hook: "Savoir où part ton argent, sans te priver inutilement.",
    topics: ["Faire son diagnostic financier", "Un budget qui tient dans la vraie vie", "Besoins, envies et méthode 50/30/20", "Un suivi en dix minutes par semaine"],
    video: { title: "Prendre le contrôle de ses finances", url: "https://youtu.be/1AO_PtXUTHE" } },
  { n: 3, title: "Épargner et gérer ses dettes", chapters: "Chapitres 16 à 24", color: "#8E7DBE",
    hook: "Se payer en premier, se protéger et sortir des pièges du crédit.",
    topics: ["Se payer en premier", "Construire son fonds d'urgence", "Bonnes et mauvaises dettes", "Éviter le surendettement"],
    video: { title: "Épargner intelligemment et gérer ses dettes", url: "https://youtu.be/U1hWMrOmXk0" } },
  { n: 4, title: "Apprendre à investir", chapters: "Chapitres 25 à 34", color: "#5AA9A0",
    hook: "Comprendre rendement, risque et intérêts composés avant de placer un franc.",
    topics: ["Actions, obligations, immobilier", "Fonds et ETF", "Cryptomonnaies et leurs risques", "Choisir selon ses objectifs"],
    video: { title: "Apprendre à investir et faire fructifier son argent", url: "https://youtu.be/UMAJUMcjKCg" } },
  { n: 5, title: "Développer ses revenus", chapters: "Chapitres 35 à 42", color: "#C98A2B",
    hook: "Ne plus dépendre d'une seule source pour tout ce que tu construis.",
    topics: ["Revenus actifs et passifs", "Compétences transformées en revenus", "Activité avec peu de capital", "Diversifier, une source à la fois"],
    video: { title: "Développer ses revenus", url: "https://youtu.be/5RrdodOfHGk" } },
  { n: 6, title: "Construire et protéger son patrimoine", chapters: "Chapitres 43 à 50", color: "#C76B98",
    hook: "Calculer ce que tu possèdes vraiment, le protéger et le transmettre.",
    topics: ["Valeur nette et patrimoine", "Assurances et protection", "Bases de la fiscalité", "Retraite et transmission"],
    video: { title: "Construire et protéger son patrimoine", url: "https://youtu.be/EL01Nnoc7rU" } },
  { n: 7, title: "Les stratégies des grandes fortunes", chapters: "Chapitres 51 à 59", color: "#5B7083",
    hook: "Gagner beaucoup n'est pas posséder beaucoup : les mécanismes, sans les légendes.",
    topics: ["Revenus contre actifs", "Levier et flux financiers", "Gestion du risque", "Principes de grands investisseurs"],
    video: { title: "Les stratégies des grandes fortunes", url: "https://youtu.be/u35qFtRhNzs" } },
  { n: 8, title: "Passer à l'action", chapters: "Chapitres 60 à 66", color: "#E4572E",
    hook: "Transformer tout ce que tu as compris en un plan écrit, à ton rythme.",
    topics: ["Objectifs à court, moyen et long terme", "Ton patrimoine de départ", "Ton premier plan sur 5, 10 et 20 ans", "Les erreurs à éviter toute une vie"],
    video: { title: "Passer à l'action", url: "https://youtu.be/Bai_FIO_jKE" } },
];

export const FAQ = [
  { q: "Je suis débutant complet, est-ce que ce livre est pour moi ?",
    a: "Oui. Le livre part de zéro : aucun terme technique n'est utilisé sans être expliqué, et les calculs restent simples. Tu avances partie après partie, dans un ordre logique." },
  { q: "Les exemples sont-ils adaptés à l'Afrique francophone ?",
    a: "Les exemples sont principalement en FCFA, avec des montants que tu peux transposer à ta situation. Quand une règle ou une taxe varie selon les pays, le livre le précise." },
  { q: "Est-ce que le livre me dit où placer mon argent ?",
    a: "Non, et c'est volontaire. C'est un outil d'éducation financière : il t'explique les mécanismes, les avantages, les limites et les risques pour que tu décides toi-même. Il ne remplace pas un conseiller agréé." },
  { q: "Les personnages et les chiffres sont-ils réels ?",
    a: "Les personnages d'exemple sont fictifs et signalés comme tels. Les rendements sont toujours présentés comme des hypothèses, jamais comme des promesses, et chaque chapitre indique ses sources." },
  { q: "Comment je reçois le livre ?",
    a: "Après le paiement, tu reçois le PDF (format A4, lisible sur téléphone, tablette et ordinateur). Tu peux aussi l'imprimer." },
  { q: "À quoi servent les vidéos ?",
    a: "À la fin de chaque partie, une vidéo gratuite du Renard reprend l'essentiel avec une histoire. Un lien et un QR code, utile si tu lis la version papier, t'y mènent directement." },
];
