# Roux et Bachand — `eval-r-b`

Site de qualification de leads pour l'équipe **Steve Bachand & Myriam Roux**
(eXp, Estrie — Sherbrooke). Basé sur le template standard `eval-vyncent`.

## Personnalisations appliquées

- **Identité** : équipe Roux et Bachand, région Estrie, franchise eXp
  (metadata, hero, form, résultats, prompt IA, fallback).
- **Badge courtier** : alterné aléatoirement à chaque visite entre Steve
  (819 300-6547) et Myriam (819 300-6558) — `components/BrokerBadge.tsx`.
- **Thème** : bleu nuit signature conservé ; accents ardoise `#303342` /
  `#757283` du brief ajoutés dans `app/globals.css`.
- **Secteurs** (`lib/regions.ts`) : Sherbrooke, Lennoxville, Magog, Orford,
  North Hatley, Waterville, Compton, Coaticook, Ayer's Cliff, Windsor.
- **Questionnaire / scoring / gating / no-sell / API** : set standard, inchangé.

## À FAIRE avant déploiement

1. **Remplacer les assets placeholder** dans `/public/` :
   - `steve.jpg`, `myriam.jpg` — photos portrait (fond uni, cadrées visage)
   - `logo-roux-bachand.png` — logo équipe, texte blanc, PNG transparent
   - `logo-exp.png` — logo eXp, texte blanc, PNG transparent
   Vérifier le cadrage via `objectPosition` dans `BrokerBadge.tsx` si besoin.
2. **Câbler les intégrations** (vides par défaut, aucun script injecté tant
   que non renseigné) :
   - Meta Pixel ID → `components/MetaPixel.tsx` (`const PIXEL_ID`)
   - Clarity Project ID → `components/Clarity.tsx` (`const CLARITY_PROJECT_ID`)
3. **Variables d'environnement Vercel** (voir `.env.local.example`) :
   - `CRM_WEBHOOK_URL` (GHL de Roux et Bachand), `CRM_WEBHOOK_SECRET` (opt.)
   - `ANTHROPIC_API_KEY` (opt. — sinon rapport déterministe)
4. **Vérifier les coordonnées GPS** des secteurs (approximatives).
5. **Tester chaque verdict** (favorable / moyen / défavorable / no_sell) et
   confirmer dans GHL que seuls les leads souhaités arrivent.

## Dév local

```bash
npm install
cp .env.local.example .env.local   # remplir si besoin
npm run dev
```

Repo : https://github.com/sunafilmsmedia/eval-r-b.git
