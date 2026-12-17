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
 *      Si tu mets un lien perso, il doit commencer par https://
 *
 *  - totalSupply : texte libre, ex. "1,000,000,000".
 *      Vide -> "Coming soon".
 *
 *  - twitterUrl / telegramUrl / websiteUrl : liens https://
 *      Vide -> bouton désactivé ("Soon").
 */
export const TOKEN_CONFIG = {
  name: "FATMAS",
  symbol: "FATMAS",
  network: "Solana",

  contractAddress: "",

  totalSupply: "",

  jupiterUrl: "",
  raydiumUrl: "",

  twitterUrl: "",
  telegramUrl: "",
  websiteUrl: ""
};
