// ILISI Wallet - page de connexion
let input_email = document.querySelector("#email");
let input_mdp = document.querySelector("#mdp");
let btn_connexion = document.querySelector("#btn-connexion");
let message = document.querySelector("#message-erreur");

// Compte de démonstration donné par l'enseignante.
let client = {
  nom: "",
  prenom: "Zakaria",
  email: "zakaria@ilsi.ma",
  mdp: "123456"
};

if (new URLSearchParams(window.location.search).has("inscription")) {
  message.textContent = "Compte créé ! Vous pouvez vous connecter.";
  message.classList.add("message-succes");
}

btn_connexion.addEventListener("click", callback);

async function callback() {
  let email = input_email.value.trim().toLowerCase();
  let mdp = input_mdp.value;
  message.classList.remove("message-succes");

  try {
    // Vérification du compte de démonstration.
    let utilisateur = null;
    if (email === client.email && mdp === client.mdp) {
      utilisateur = client;
    } else {
      // Recherche d'un compte créé depuis le formulaire.
      let compte = lireComptes().find(c => c.email === email);
      if (compte && await empreinte(mdp, compte.sel) === compte.mdp) {
        utilisateur = compte;
      }
    }

    if (utilisateur) {
      // On garde seulement l'identité de l'utilisateur connecté.
      sessionStorage.setItem(CLE_SESSION, JSON.stringify({
        nom: utilisateur.nom,
        prenom: utilisateur.prenom,
        email: utilisateur.email
      }));
      window.location.href = "accueil.html";
    } else {
      message.textContent = "Adresse e-mail ou mot de passe incorrect.";
    }
  } catch (erreur) {
    message.textContent = "Connexion impossible. Ouvrez le projet avec Live Server.";
  }
}

// Afficher ou masquer le mot de passe.
document.querySelector("#btn-afficher-mdp").addEventListener("click", function () {
  if (input_mdp.type === "password") {
    input_mdp.type = "text";
    this.textContent = "Masquer";
  } else {
    input_mdp.type = "password";
    this.textContent = "Afficher";
  }
});
