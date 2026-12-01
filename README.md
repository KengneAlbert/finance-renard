# Page de vente — Comment Bien Gérer son Argent

Next.js 15 (App Router, TypeScript). Aucune dépendance en dehors de Next/React. Polices Fraunces et Manrope via `next/font/google` : téléchargées au build (connexion requise), puis servies par le site. Animations maison dans `components/Motion.tsx`.

## Démarrer
```bash
npm install
cp .env.example .env.local   # puis renseigner le lien de paiement et le prix
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## À configurer (`.env.local`)
- Paiement : deux plateformes. Swinmo pour les 12 pays qu'il couvre, Chariow pour les autres. Liens et liste des pays dans `lib/data.ts` (`NEXT_PUBLIC_SWINMO_URL` / `NEXT_PUBLIC_CHARIOW_URL` pour les remplacer). `middleware.ts` lit le pays fourni par l'hébergeur (Vercel, Cloudflare) et le pose dans le cookie `fr_cc` ; sans cette information, le fuseau horaire du navigateur sert de secours. Si Swinmo ajoute un pays, l'ajouter à `SWINMO_COUNTRIES`.
- `NEXT_PUBLIC_PRICE_FCFA` / `NEXT_PUBLIC_OLD_PRICE_FCFA` : prix en FCFA, en chiffres (11998 par défaut), et prix barré optionnel. Affichage en FCFA dans les zones UEMOA et CEMAC, en euros en Europe (parité fixe 655,957), en dollars ailleurs (taux BCE rafraîchi chaque jour, voir `lib/price.ts`). Les listes de pays sont dans `lib/data.ts`.
- `NEXT_PUBLIC_SITE_URL` : URL publique (aperçu de partage, SEO).

## Contenu
- Textes du programme, vidéos et FAQ : `lib/data.ts`.
- Page : `app/page.tsx` · styles : `app/globals.css`.
- Visuels du livre : `public/book/` (couverture et 3 pages d'aperçu).

Déploiement : Vercel (import du dépôt, ajouter les variables d'environnement).
