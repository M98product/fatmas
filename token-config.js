/**
 * ============================================================
 *  FATMAS — TOKEN CONFIGURATION
 *  C'est le SEUL fichier à modifier après le lancement.
 *  Tout le site lit ses valeurs ici.
 * ============================================================
 *
 *  - contractAddress : l'adresse (mint) du token sur Solana.
 *      Vide  -> le site affiche "CA COMING SOON" et désactive
 *               les boutons COPY / BUY.
 *      Rempli et valide -> tout s'active automatiquement.
 *      Rempli mais invalide -> rien ne s'active (sécurité).
 *
 *  - jupiterUrl / raydiumUrl : liens d'achat.
 *      Laisse vide pour générer automatiquement le lien officiel
 *      Jupiter / Raydium à partir du contractAddress.
 *      Un lien perso doit commencer par https:// ET contenir le CA.
 *
 *  - totalSupply : texte libre, ex. "1,000,000,000".
 *      Vide -> "Coming soon".
 *
 *  - twitterUrl : lien https:// vers le compte X.
 *      Vide -> bouton X désactivé.
 *
 *  - websiteUrl : l'adresse finale du site (pour le SEO).
 */
export const TOKEN_CONFIG = {
  name: "FATMAS",
  symbol: "FATMAS",
  network: "Solana",

  contractAddress: "FnjB6cJmbH5mJwj9yszrSMK7jpSji6vJnJv5dyjEcXBg",

  totalSupply: "",

  jupiterUrl: "",
  raydiumUrl: "",

  twitterUrl: "https://x.com/Fatmassvo",
  websiteUrl: ""
};
