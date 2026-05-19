# Bibliotheque

Application Angular de gestion de bibliotheque personnelle.

## Fonctionnalites

- Ajouter, modifier et supprimer des livres.
- Rechercher par titre, auteur, categorie ou annee.
- Filtrer les livres disponibles et trier par titre, auteur, annee ou note.
- Deplacer les livres entre categories par glisser-deposer.
- Consulter une fiche detaillee et noter les livres.
- Voir les statistiques de collection.
- Conserver les donnees dans le stockage local du navigateur.

## Prerequis

- Node.js compatible avec Angular 21.
- npm.

## Installation

```bash
npm install
```

## Developpement

```bash
npm start
```

Ouvrir `http://localhost:4200/`.

## Verification production

```bash
npm run check
```

La commande genere le build optimise dans `dist/book-app-tp/`.

## Notes de production

Cette version est prete pour un usage personnel ou une petite demonstration sans serveur: les donnees sont stockees dans `localStorage`. Pour un usage multi-utilisateur reel, brancher `BookService` sur une API avec authentification, sauvegarde serveur et controle d'acces.
