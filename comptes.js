// Fonctions communes pour la connexion et l'inscription.
// Uniquement pour une démonstration locale, sans véritable serveur.
const CLE_COMPTES = "ilisi-comptes";
const CLE_SESSION = "ilisi-session";

function lireComptes() {
  return JSON.parse(localStorage.getItem(CLE_COMPTES) || "[]");
}

function enregistrerComptes(comptes) {
  localStorage.setItem(CLE_COMPTES, JSON.stringify(comptes));
}

// Évite d'enregistrer les mots de passe en clair dans le navigateur.
// Cette empreinte ne remplace pas une authentification sécurisée côté serveur.
async function empreinte(mdp, sel) {
  const octets = new TextEncoder().encode(sel + mdp);
  const resultat = await crypto.subtle.digest("SHA-256", octets);
  return Array.from(new Uint8Array(resultat), octet => octet.toString(16).padStart(2, "0")).join("");
}
