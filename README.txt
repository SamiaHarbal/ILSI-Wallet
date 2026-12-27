ILISI WALLET - TP JavaScript
===========================

Travail demandé :
1. Déconnexion : retour de la page d'accueil à la page de connexion.
2. Création du compte : formulaire, validation et connexion avec le nouveau compte.

Comment lancer :
- Extraire le ZIP.
- Ouvrir le dossier ILISI_Wallet dans VS Code.
- Installer l'extension Live Server si nécessaire.
- Clic droit sur index.html > Open with Live Server.
  Une adresse localhost ou 127.0.0.1 s'ouvre dans le navigateur.
- Alternative : dans le dossier, lancer "python -m http.server 8000",
  puis ouvrir http://localhost:8000/index.html.

Compte fourni par l'enseignante : zakaria@ilsi.ma / 123456.
Vous pouvez aussi créer un compte fictif, puis vous connecter.

Fichiers :
index.html / connexion.js : connexion et lien d'inscription.
inscription.html / inscription.js : formulaire et création du compte.
comptes.js : fonctions communes de stockage et empreinte du mot de passe.
accueil.html / accueil.js : affichage du titulaire et déconnexion.
style.css : feuille de style originale, avec styles pour l'inscription.

Ce projet conserve le tableau de bord d'origine. Les opérations financières,
le solde, les filtres et les liens prévus mais non demandés dans ce TP ne
sont pas implémentés.

IMPORTANT : projet pédagogique local, sans serveur ni vraie sécurité.
Utiliser uniquement des noms, e-mails et mots de passe fictifs.
Les comptes sont conservés dans localStorage, la session dans sessionStorage.
Les données ne sont pas partagées entre navigateurs ou ordinateurs.
