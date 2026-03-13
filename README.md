<<<<<<< HEAD
# EcoStore - E-commerce Application

## 📖 À quoi sert ce projet ?

**EcoF** (EcoStore) est une plateforme de commerce électronique moderne et robuste conçue pour simplifier la vente en ligne de produits électroniques (smartphones, accessoires, etc.). Le projet combine la puissance du framework PHP **Laravel 12** pour une API backend sécurisée et performante, avec la réactivité de **React 19** pour une interface utilisateur fluide et dynamique. 

Cette application permet aux clients de parcourir un catalogue, de filtrer par marque, et de passer des commandes en toute simplicité. Pour les administrateurs, elle offre un tableau de bord complet pour gérer les stocks, les catégories de produits et suivre les ventes en temps réel.

---

## 🚀 Guide de démarrage : 

Suivez ces étapes pour installer et lancer le projet sur votre machine locale.

### 1. Prérequis système

Avant de commencer, assurez-vous d'avoir installé les outils suivants :
- **PHP** >= 8.2 (avec les extensions requises pour Laravel)
- **Composer** (Gestionnaire de dépendances PHP)
- **Node.js** >= 18.x & **NPM**
- **MySQL** (Serveur de base de données)

### 2. Installation et Configuration

**Étape A : Récupérer le projet**
```bash
git clone <https://github.com/amiiineeee/EcoF_A.git >
cd EcoF
```

**Étape B : Installer les dépendances**
```bash
# Dépendances backend
composer install

# Dépendances frontend
npm install
```

**Étape C : Configuration de l'environnement**
1. Copiez le fichier d'exemple : `cp .env.example .env`
2. Ouvrez le fichier `.env` et configurez vos accès à la base de données :
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=phonea
   DB_USERNAME=root
   DB_PASSWORD=
   ```
3. Générez la clé de cryptage : `php artisan key:generate`

**Étape D : Préparer la base de données**
1. Créez une base de données nommée `phonea` dans votre serveur MySQL.
2. Lancez les migrations (création des tables) et le seeding (données de test) :
   ```bash
   php artisan migrate --seed
   ```

---

### 3. Comment lancer le projet

Pour que l'application fonctionne, vous devez lancer **le serveur backend** et **le serveur frontend** simultanément.

#### Option Rapide (Une seule commande) :
Utilisez cette commande pour lancer tout d'un coup :
```bash
npm start
```
*Cette commande utilise `concurrently` pour exécuter `php artisan serve` et `npm run dev` ensemble.*

#### Option Manuelle (Deux terminaux) :
Si vous préférez séparer les logs :
1. **Terminal 1 (Backend) :** `php artisan serve`
2. **Terminal 2 (Frontend) :** `npm run dev`

---

### 4. Accéder à l'application

Une fois les serveurs lancés, ouvrez votre navigateur sur :
👉 **[http://localhost:8000](http://localhost:8000)**

---

## 👥 Comptes de test

### Administrateur
- **Email** : `admin@example.com`
- **Mot de passe** : `password`
- **Accès** : Dashboard admin, gestion des produits et marques

### Client
- **Email** : `customer@example.com`
- **Mot de passe** : `password`
- **Accès** : Navigation, commandes

## 🎯 Fonctionnalités

### Pour les clients
- 🛍️ Parcourir le catalogue de produits
- 🔍 Filtrer par marque
- 🛒 Ajouter au panier
- 📦 Passer commande
- 📋 Consulter l'historique des commandes

### Pour les administrateurs
- ⚙️ Gérer les produits (CRUD)
- 🏷️ Gérer les marques (CRUD)
- 👥 Gérer les utilisateurs
- 📊 Vue d'ensemble des commandes

## 🗂️ Structure du projet

```
EcoF/
├── app/
│   ├── Http/Controllers/      # Contrôleurs API
│   ├── Models/                 # Modèles Eloquent
│   └── Http/Middleware/        # Middleware (CheckRole)
├── database/
│   ├── migrations/             # Migrations de base de données
│   └── seeders/                # Seeders (données initiales)
├── routes/
│   └── api.php                 # Routes API
├── resources/
│   ├── js/
│   │   ├── api/               # Services API (Axios)
│   │   ├── components/        # Composants React
│   │   ├── context/           # Context API (Auth)
│   │   ├── pages/             # Pages React
│   │   ├── App.jsx            # Routeur principal
│   │   └── main.jsx           # Point d'entrée React
│   ├── css/
│   │   └── app.css            # Styles Tailwind
│   └── views/
│       └── welcome.blade.php  # Vue principale
└── public/                     # Assets compilés
```

## 🔑 API Endpoints

### Public
- `GET /api/brands` - Liste des marques
- `GET /api/products` - Liste des produits
- `GET /api/products/{id}` - Détails d'un produit

### Authentifié
- `GET /api/orders` - Commandes de l'utilisateur
- `POST /api/orders` - Créer une commande
- `POST /api/payments` - Enregistrer un paiement

### Admin uniquement
- `POST /api/products` - Créer un produit
- `PUT /api/products/{id}` - Modifier un produit
- `DELETE /api/products/{id}` - Supprimer un produit
- `POST /api/brands` - Créer une marque
- `PUT /api/brands/{id}` - Modifier une marque
- `DELETE /api/brands/{id}` - Supprimer une marque

## 🛠️ Technologies utilisées

### Backend
- **Laravel 12** - Framework PHP
- **MySQL/SQLite** - Base de données
- **Sanctum** - Authentification API

### Frontend
- **React 19** - Framework JavaScript
- **React Router** - Routing
- **Axios** - Requêtes HTTP
- **Tailwind CSS** - Framework CSS
- **Vite** - Build tool

## 📝 Commandes utiles

### Réinitialiser la base de données

```bash
php artisan migrate:fresh --seed
```

### Lancer les tests (si configurés)

```bash
php artisan test
```

### Build de production

```bash
npm run build
```

### Vider le cache

```bash
php artisan cache:clear
php artisan config:clear
php artisan route:clear
```

## 🐛 Dépannage

### Erreur de connexion API
- Vérifiez que les deux serveurs sont lancés
- Vérifiez que l'URL de l'API dans `resources/js/api/api.js` est correcte (`http://localhost:8000/api`)

### Erreur de base de données
- Vérifiez vos paramètres `.env`
- Assurez-vous que la base de données existe
- Relancez les migrations : `php artisan migrate:fresh --seed`

### Erreur de compilation Vite
- Supprimez `node_modules` et relancez `npm install`
- Vérifiez que la version de Node.js est correcte

## 📄 Licence

Ce projet est sous licence MIT.

## 👨‍💻 Auteur

Développé pour EcoStore.
=======
# EcoF_A
>>>>>>> 1c22c7904f2833e763b829887e452101f6f1297d
