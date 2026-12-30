# Rashish Portfolio

```
npm install
npm run dev
```
Node 20.19+ chahiye. Projects, links aur age `src/data.js` mein; baaki text `src/components/` mein.

Modelling photos: `src/assets/modeling/` folder mein daalo, gallery apne aap ban jayegi.

Nav mein is section ka naam "Lookbook" hai.
Lookbook alag page hai: nav se ya URL ke end mein #lookbook se khulta hai.

Lookbook alag page hai (`#/lookbook`), nav se khulta hai.

## Deploy (Vercel)

1. Is folder ko GitHub repo mein push karo (`node_modules` aur `dist` mat daalna, `.gitignore` sambhal lega).
2. vercel.com par "Add New Project" mein wahi repo chuno. Framework: Vite, Build: `npm run build`, Output: `dist`.
3. Deploy. Security headers `vercel.json` se apne aap lagte hain.

Domain `rashishportfolio.vercel.app` se alag ho to `index.html` mein canonical aur og links badal do.

Bahar ka koi naya script, font ya image (analytics, CDN) lagao to `vercel.json` ki Content-Security-Policy mein us domain ko allow karna padega.

## Photo protection

Right-click, drag aur long-press save band hain. Screenshot ya developer tools se copy koi website nahi rok sakti.
