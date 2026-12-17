# FATMAS ($FATMAS) — Site officiel

Site one-page du memecoin Solana **FATMAS**. HTML / CSS / JavaScript pur, sans build, prêt pour Vercel.

## Structure

```
index.html        Page unique (header, hero, about, tokenomics, buy, footer)
styles.css        Styles + responsive
main.js           Logique : lit token-config.js, valide le CA, active les boutons, neige, pièces
token-config.js   ⭐ LE fichier à modifier après le lancement
vercel.json       Config Vercel (cache, en-têtes)
robots.txt        SEO
assets/           Personnage détouré, logo, favicon, image de partage, polices (fonts/)
```

## Modifier le CA après le lancement

1. Ouvre `token-config.js` (sur GitHub : clique sur le fichier, puis sur le crayon ✏️).
2. Colle l'adresse du token entre les guillemets :

   ```js
   contractAddress: "TON_ADRESSE_SOLANA_ICI",
   totalSupply: "1,000,000,000",
   twitterUrl: "https://x.com/...",
   ```

3. Clique **Commit changes**. Vercel redéploie automatiquement en ~30 secondes.

Ce qui se passe alors tout seul :

- le CA s'affiche partout (hero, tokenomics, section buy) ;
- le bouton **COPY CONTRACT ADDRESS** s'active ;
- **BUY ON JUPITER** et **BUY ON RAYDIUM** s'activent.

### Liens d'achat

- Laisse `jupiterUrl` et `raydiumUrl` **vides** : le site génère les liens officiels à partir du CA
  (`https://jup.ag/swap/SOL-<CA>` et `https://raydium.io/swap/?inputMint=sol&outputMint=<CA>`).
- Si tu mets un lien perso, il doit commencer par `https://` **et contenir le CA**. Sinon il est ignoré et le lien officiel est utilisé : impossible de pointer vers un autre token par erreur.

### Sécurité / validation

- Le CA est vérifié (base58, 32 octets = vraie clé publique Solana). Une adresse invalide n'est **jamais** affichée : le site reste en « CA COMING SOON » et une erreur apparaît dans la console du navigateur (F12).
- CA vide → « CA COMING SOON », boutons copie et achat désactivés.
- `twitterUrl` vide → bouton X grisé ; rempli → « Follow on X » et « Join the community » mènent vers ton X.
- Astuce : clique sur le personnage dans le hero, il secoue son sac et des pièces volent.

## Déployer sur Vercel

1. Va sur [vercel.com](https://vercel.com) → **Add New… → Project**.
2. Importe le dépôt GitHub `fatmas`.
3. Framework Preset : **Other**. Pas de commande de build, dossier racine `./`.
4. **Deploy**. Ensuite ajoute ton domaine dans *Settings → Domains*.

Une fois le domaine connu, mets-le dans `websiteUrl` (ajoute la balise canonical).

## Tester en local

Le site utilise des modules JS, il faut donc un petit serveur (pas d'ouverture directe du fichier) :

```bash
npx serve .
# ou
python -m http.server 8000
```

---

Just a meme. Not financial advice.
