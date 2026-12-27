// ILISI Wallet - page d'accueil
let btn_deconnexion = document.querySelector("#btn-deconnexion");

// Partie 1 : Déconnexion.
btn_deconnexion.addEventListener("click", deconnexion);

function deconnexion() {
  // Supprime seulement la session, pas le compte créé.
  sessionStorage.removeItem("ilisi-session");
  window.location.replace("index.html");
}

// Vérification de l'utilisateur connecté et affichage de son nom.
function verifierSession() {
  let utilisateur = JSON.parse(sessionStorage.getItem("ilisi-session") || "null");

  if (utilisateur === null) {
    window.location.replace("index.html");
  } else {
    let nomComplet = (utilisateur.prenom + " " + utilisateur.nom).trim();
    document.querySelector("#titulaire").textContent = nomComplet;
    document.querySelector("#titulaire-carte").textContent = nomComplet;
    document.querySelector("#avatar").textContent =
      (utilisateur.prenom.charAt(0) + utilisateur.nom.charAt(0)).toUpperCase();
  }
}

verifierSession();
// Vérifie aussi la session quand on utilise le bouton Retour du navigateur.
window.addEventListener("pageshow", verifierSession);
