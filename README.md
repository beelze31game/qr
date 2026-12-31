# QR//SCAN

**QR//SCAN** est un lecteur de QR codes léger, moderne et responsive, conçu pour être hébergé gratuitement sur **GitHub Pages**. Il permet de décoder un QR code à partir d'une image importée ou d'une image accessible par URL, puis de consulter, copier et retrouver les résultats grâce à un historique conservé localement.

> Interface noir, blanc et rouge — traitement des images dans le navigateur — aucun backend requis.

---

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Comment utiliser QRSCAN](#comment-utiliser-qrscan)
- [Historique local](#historique-local)
- [Confidentialité et sécurité](#confidentialité-et-sécurité)
- [Compatibilité et limites](#compatibilité-et-limites)
- [Technologies utilisées](#technologies-utilisées)
- [Structure du projet](#structure-du-projet)
- [Installation et publication sur GitHub Pages](#installation-et-publication-sur-github-pages)
- [Personnalisation](#personnalisation)
- [Dépannage](#dépannage)

---

## Fonctionnalités

### 1. Décoder un QR code depuis une image

- Importer une image depuis son appareil avec le sélecteur de fichiers.
- Glisser-déposer une image dans la zone d'import.
- Prise en charge des formats d'image reconnus par le navigateur, notamment PNG, JPG, WEBP et GIF.
- Affichage d'un aperçu de l'image sélectionnée.
- Suppression de l'image chargée pour en choisir une autre.
- Détection et décodage du QR code directement dans le navigateur.

**Utilisation :**
1. Ouvrir l'onglet **Importer une image**.
2. Cliquer sur la zone d'import ou glisser-déposer une image.
3. Attendre la lecture automatique.
4. Consulter le contenu décodé dans la section **Contenu détecté**.

### 2. Décoder un QR code depuis une URL

- Coller l'adresse HTTP ou HTTPS d'une image contenant un QR code.
- Charger l'image distante directement dans l'interface.
- Afficher un aperçu de l'image récupérée.
- Lancer automatiquement le décodage après le chargement.

**Utilisation :**
1. Ouvrir l'onglet **Depuis une URL**.
2. Coller l'URL directe de l'image.
3. Cliquer sur **Décoder** ou appuyer sur Entrée.
4. Consulter le résultat.

**Important :** l'adresse doit pointer vers une image accessible publiquement. Le serveur qui héberge l'image doit autoriser son utilisation depuis un autre site (règles CORS). Si le chargement est bloqué, télécharger l'image puis utiliser l'import local.

### 3. Afficher le résultat du décodage

Après une lecture réussie, QR//SCAN affiche le contenu détecté dans une zone dédiée.

- Affichage du texte décodé sans modification.
- Identification des contenus qui ressemblent à une URL HTTP ou HTTPS.
- Affichage d'un bouton **Ouvrir le lien** pour les URL reconnues.
- Possibilité de copier le contenu dans le presse-papiers.
- Message de statut en cas de succès ou d'erreur.

Les contenus QR sont affichés comme du texte. Le site ne les exécute pas.

### 4. Copier le résultat

Le bouton **Copier le résultat** copie le contenu décodé dans le presse-papiers.

Cette fonction dépend des autorisations du navigateur. Sur certains navigateurs, l'accès au presse-papiers nécessite une page servie en HTTPS et une action explicite de l'utilisateur.

### 5. Ouvrir un lien détecté

Si le QR code contient une URL commençant par `http://` ou `https://`, QR//SCAN affiche le bouton **Ouvrir le lien**.

- Le lien s'ouvre dans un nouvel onglet.
- L'ouverture utilise les protections `noopener` et `noreferrer`.
- Les autres contenus restent affichés comme du texte et ne sont pas ouverts automatiquement.

Vérifiez toujours la destination avant d'ouvrir un lien provenant d'un QR code inconnu.

### 6. Historique des scans

QR//SCAN conserve localement les **20 derniers résultats** décodés.

- Le résultat le plus récent apparaît en premier.
- Les doublons sont regroupés : un même contenu n'est pas ajouté plusieurs fois.
- La date et l'heure du scan sont affichées.
- Chaque entrée dispose d'une action de copie.
- Le bouton **Tout effacer** supprime l'historique enregistré.

L'historique est enregistré dans le `localStorage` du navigateur. Il reste propre à ce navigateur et à cet appareil : il n'est pas synchronisé entre plusieurs appareils.

### 7. Interface responsive

- Design sombre noir, blanc et rouge.
- Mise en page adaptée aux ordinateurs, tablettes et mobiles.
- Navigation simple entre l'import d'image et la lecture par URL.
- États visuels pour le chargement, la réussite et les erreurs.
- Favicon personnalisée.

---

## Comment utiliser QR//SCAN

### Importer une image

1. Accéder au site.
2. Sélectionner **Importer une image**.
3. Choisir un fichier image ou le déposer dans la zone prévue.
4. Le décodage démarre automatiquement.
5. Copier le résultat ou ouvrir le lien s'il s'agit d'une URL.

### Utiliser une URL

1. Sélectionner **Depuis une URL**.
2. Coller une URL directe vers une image QR.
3. Cliquer sur **Décoder**.
4. Si l'image est accessible et autorise CORS, le résultat s'affiche.

### Retrouver un ancien résultat

1. Descendre jusqu'à la section **Historique récent**.
2. Repérer le résultat souhaité.
3. Cliquer sur l'icône de copie pour le copier à nouveau.

---

## Historique local

Les données d'historique sont stockées sous la clé suivante :

```text
qrscan-history-v1
```

Le stockage est limité aux 20 résultats les plus récents. Pour supprimer l'historique, utiliser le bouton **Tout effacer** dans l'interface.

L'historique peut également être supprimé en effaçant les données de site dans les paramètres du navigateur. Le mode de navigation privée et les réglages du navigateur peuvent empêcher sa conservation.

---

## Confidentialité et sécurité

- Les images importées sont lues dans le navigateur.
- QR//SCAN ne possède pas de serveur applicatif et n'envoie pas les images à un backend QR.
- L'historique reste dans le stockage local du navigateur.
- Les contenus décodés ne sont pas exécutés.
- Les liens ne sont jamais ouverts automatiquement.
- Les images distantes sont soumises aux règles CORS de leur hébergeur.

**Dépendance externe :** la bibliothèque `jsQR` est chargée depuis jsDelivr. Une connexion Internet est nécessaire pour récupérer cette bibliothèque au chargement du site. Le fichier image importé localement est ensuite analysé dans le navigateur.

---

## Compatibilité et limites

- Le navigateur doit prendre en charge JavaScript, Canvas et `localStorage`.
- Les formats image dépendent des formats reconnus par le navigateur.
- Le décodage est conçu pour les QR codes. Il ne s'agit pas d'un lecteur universel de codes-barres.
- Une image floue, trop petite, inclinée, partiellement masquée ou de faible contraste peut ne pas être décodée.
- Le traitement réduit les images très grandes à une dimension maximale de 2600 pixels sur leur plus grand côté.
- Une image distante peut échouer si son serveur interdit l'accès CORS.
- Le presse-papiers peut être indisponible si le navigateur ne l'autorise pas.
- L'historique est local à un navigateur et peut être effacé par l'utilisateur ou le navigateur.

---

## Technologies utilisées

| Technologie | Rôle |
|---|---|
| HTML5 | Structure de la page |
| CSS3 | Interface responsive et thème visuel |
| JavaScript | Gestion des interactions et du décodage |
| [jsQR](https://github.com/cozmo/jsQR) | Détection et lecture des QR codes |
| Canvas API | Analyse des pixels de l'image |
| localStorage | Conservation locale de l'historique |
| GitHub Pages | Hébergement statique |

Aucun framework ni processus de compilation n'est nécessaire.

---

## Structure du projet

```text
qr-scan/
├── index.html
├── styles.css
├── app.js
├── README.md
└── assets/
    ├── favicon.svg
    └── og-image.svg
```

- `index.html` : contenu de la page et métadonnées.
- `styles.css` : apparence, couleurs et adaptation mobile.
- `app.js` : import, chargement, décodage, copie et historique.
- `assets/favicon.svg` : icône du site.
- `assets/og-image.svg` : visuel prévu pour l'aperçu de partage.

---

## Installation et publication sur GitHub Pages

1. Créer un dépôt GitHub, par exemple `qr-scan`.
2. Ajouter à la racine du dépôt les fichiers et dossiers du projet.
3. Ouvrir **Settings → Pages**.
4. Dans **Build and deployment**, choisir **Deploy from a branch**.
5. Sélectionner la branche `main` et le dossier `/ (root)`.
6. Enregistrer et attendre la publication.
7. Ouvrir l'URL GitHub Pages affichée dans les paramètres du dépôt.

Aucun serveur, base de données ou configuration backend n'est requis.

---

## Personnalisation

### Modifier les couleurs

Les couleurs principales sont définies au début de `styles.css` dans `:root` :

```css
:root {
  --bg: #090909;
  --panel: #121212;
  --panel2: #171717;
  --line: #292929;
  --muted: #858585;
  --white: #f5f5f5;
  --red: #ed2638;
}
```

Modifier ces variables permet de personnaliser rapidement le thème.

### Modifier le titre et la description

Modifier les balises `title`, `meta name="description"` et les balises Open Graph dans le `<head>` de `index.html`.

### Modifier l'image de partage

Le projet fournit `assets/og-image.svg`. Pour une compatibilité optimale avec les aperçus des réseaux sociaux, il est recommandé de créer une version PNG ou JPG de **1200 × 630 pixels**, puis de renseigner son URL HTTPS absolue dans `og:image` et `twitter:image`.

---

## Dépannage

### « Aucun QR code détecté »

- Vérifier que l'image contient bien un QR code.
- Utiliser une image plus nette et mieux éclairée.
- Éviter les images trop petites ou fortement compressées.
- Essayer une autre image ou un recadrage plus serré.

### « Impossible de charger cette image » depuis une URL

- Vérifier que l'URL est correcte et accessible publiquement.
- Utiliser l'adresse directe du fichier image, pas forcément la page web qui l'affiche.
- Si le serveur bloque CORS, télécharger l'image puis l'importer depuis l'appareil.

### La bibliothèque de décodage ne se charge pas

- Vérifier la connexion Internet.
- Vérifier que jsDelivr n'est pas bloqué par le réseau ou une extension.
- Recharger la page.

### L'historique n'est pas conservé

- Vérifier que le navigateur autorise le stockage local.
- Éviter le mode privé si le navigateur efface les données à la fermeture.
- Ne pas effacer les données du site si l'on souhaite conserver l'historique.

---

## Licence

Projet fourni comme base de site statique à personnaliser et publier. La bibliothèque jsQR est un projet tiers soumis à sa propre licence : consulter son dépôt avant toute redistribution ou utilisation dans un contexte soumis à des exigences particulières.
