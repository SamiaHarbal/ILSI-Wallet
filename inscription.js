// ILISI Wallet - création d'un compte
let formulaire = document.querySelector("#form-inscription");
let bouton = document.querySelector("#btn-inscription");
let message = document.querySelector("#message-erreur");

formulaire.addEventListener("submit", inscription);

async function inscription(event) {
  // On empêche le rechargement automatique de la page.
  event.preventDefault();

  let nom = document.querySelector("#nom").value.trim();
  let prenom = document.querySelector("#prenom").value.trim();
  let dateNaissance = document.querySelector("#date-naissance").value;
  let email = document.querySelector("#email").value.trim().toLowerCase();
  let mdp = document.querySelector("#mdp").value;
  let confirmation = document.querySelector("#confirmation").value;

  // Vérification des informations.
  if (nom === "" || prenom === "" || dateNaissance === "" || email === "" || mdp === "") {
    message.textContent = "Veuillez remplir tous les champs.";
    return;
  }

  if (new Date(dateNaissance) > new Date()) {
    message.textContent = "La date de naissance ne peut pas être dans le futur.";
    return;
  }

  if (mdp.length < 6) {
    message.textContent = "Le mot de passe doit contenir au moins 6 caractères.";
    return;
  }

  if (mdp !== confirmation) {
    message.textContent = "Les mots de passe ne correspondent pas.";
    return;
  }

  bouton.disabled = true;
  try {
    let comptes = lireComptes();

    // Une même adresse e-mail ne doit pas être utilisée deux fois.
    if (email === "zakaria@ilsi.ma" || comptes.some(c => c.email === email)) {
      message.textContent = "Cette adresse e-mail est déjà utilisée.";
      return;
    }

    // Création de l'objet compte.
    let sel = crypto.randomUUID();
    let compte = {
      nom: nom,
      prenom: prenom,
      dateNaissance: dateNaissance,
      email: email,
      sel: sel,
      mdp: await empreinte(mdp, sel)
    };

    comptes.push(compte);
    enregistrerComptes(comptes);

    // Retour vers la connexion après création du compte.
    window.location.href = "index.html?inscription=ok";
  } catch (erreur) {
    message.textContent = "Enregistrement impossible. Ouvrez le projet avec Live Server.";
  } finally {
    bouton.disabled = false;
  }
}
