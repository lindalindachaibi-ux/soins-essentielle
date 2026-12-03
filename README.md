# Essenti'Elle – Site des soins (Next.js)

Page d'accueil : hero animé, à propos, cartes des soins, bandeau parallax, réservation.
Charte : Cormorant Garamond, Jost, Tangerine + palette beige / olive / doré.

## Lancer
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Remplacer les images (public/)
- `hero/1.jpg` … `7.jpg` (portrait 3:4, la 4e est la plus grande)
- `images/apropos-1.jpg`, `apropos-2.jpg`
- `images/soin-drainage.jpg`, `soin-anticellulite.jpg`, `soin-kobido.jpg`
- `images/pause.jpg`
Les images actuelles sont des images d'attente aux couleurs de la charte.

## Où modifier
- Textes et soins : `components/Soins.tsx`, `About.tsx`, `Hero.tsx`
- Formulaire (TODO Supabase) : `components/Reservation.tsx`
- Couleurs : variables `:root` dans `app/globals.css`
- Parallax : `components/Parallax.tsx`
