# Eval première semaine - ALT

Ce projet est une plateforme web de gestion d’événements, de ressources partagées et de notifications.  
Il est composé d’un **back-end Node.js/MySQL** et d’un **front-end React/TypeScript avec Tailwind CSS**.

---

## 1. Modélisation de la base de données

### Étapes réalisées

1. **Nettoyage et clarification du MCD**  
   - Le MCD initial a été réorganisé pour être plus cohérent avec un modèle conceptuel.  
   - Découverte et utilisation de **Mermaid** pour visualiser les diagrammes :  
     [Lien vers MCD](https://www.mermaidchart.com/d/56e0ff61-7071-43f9-bac7-ec96dfc21092)

2. **Transformation en MLD**  
   - Ajout des tables d’association et des clés étrangères pour refléter les relations.  
   - [Lien vers MLD](https://www.mermaidchart.com/d/9cd192de-294a-424f-b457-f90b817ce0d9)

3. **Modèle physique de données (MPD) sur MySQL Workbench**  
   - Création du script SQL final pour la base de données.  
   - Intégration des tables pour les utilisateurs, groupes, publications, commentaires, messages, événements, ressources et notifications.

---

## 2. Back-end

### Installation et lancement
```bash
cd serveur
npm install
npm run start
```

### Stack et dépendances
 - **Dependencies :**
 ```
{
  "cors": "^2.8.5",
  "dotenv": "^17.2.3",
  "express": "^5.1.0",
  "express-validator": "^7.2.1",
  "mysql2": "^3.15.1"
}
 ```
  - DevDependencies :
 ```
{
  "nodemon": "^3.1.10",
  "prettier": "^3.6.2"
}
 ```

### Structure et fonctionnalités
- Configuration du serveur avec index.js et connexion à la base de données.
- Création de fakedatas et d’un seed pour peupler la base.
- Routes REST par entité (events, notifications, resources) :
- Architecture routeur → controller → repository, avec un abstractRepository.
- Middleware pour la validation des données entrantes.
- Nettoyage du code avec Prettier.
- Test des routes avec Postman pour s’assurer du bon fonctionnement.

---

## 3. Front-end

### Installation et lancement
```bash
cd client
npm install
npm run dev
```

### Stack et dépendances
 - **Dependencies :**
 ```
{
  "@tailwindcss/vite": "^4.1.13",
  "dotenv": "^17.2.3",
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "swr": "^2.3.6",
  "tailwindcss": "^4.1.13"
}
 ```


 ### Étapes de développement
1. Nettoyage du template initial Vite + React + TypeScript.
2. Mise en place du MVP selon le mockup : [Mockup fourni](https://p06-s01-mockups.alt-tools.tech/)
    - Ajout de mockdatas pour afficher des événements, notifications et ressources.
    - Implémentation des logiques front : changement d’onglets, breadcrumbs, ouverture des modales, marquer comme lus, etc.
    - Structure : Navbar → Resources → Events → Notifications.

3. **Connexion à l’API**
    - Création d’un Context/Provider pour récupérer les données via les routes API (fetch et useSWR).
    - Intégration avec les composants front (Notifications, Events, etc.).

4. **Documentation et maintenance**
    - Ajout de JSDoc pour les composants avec props et pour les utils/helpers.

### Améliorations
- Lier les resources et leurs modales à l’API.
- Route PUT pour le RSVP qui gère les duplications si déjà répondu.
- Modification du back pour générer automatiquement une notification à chaque action pertinente.
- Refactor et clean-up du code pour plus de maintenabilité.

---

## 4. Liens utiles
- [MCD Mermaid](https://www.mermaidchart.com/d/56e0ff61-7071-43f9-bac7-ec96dfc21092)

- [MLD Mermaid](https://www.mermaidchart.com/d/9cd192de-294a-424f-b457-f90b817ce0d9)

- [Mockup UI](https://p06-s01-mockups.alt-tools.tech/)