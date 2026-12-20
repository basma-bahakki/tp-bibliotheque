# TP Bibliothèque - API REST Laravel

API REST de gestion d'un catalogue de livres (Laravel + MariaDB) et interface web (HTML, Bootstrap, JavaScript).

## Structure du dépôt

- `backend/` : API Laravel
- `frontend/` : interface web (`index.html`, `script.js`)

## Prérequis

PHP 8.2+, Composer, MariaDB (XAMPP), Git, Postman, VS Code avec l'extension Live Server.

## Lancer le backend

```bash
git clone https://github.com/basma-bahakki/tp-bibliotheque.git
cd tp-bibliotheque/backend
composer install
cp .env.example .env
php artisan key:generate
```

Créer la base `bibliotheque` dans phpMyAdmin, puis configurer `backend/.env` :

```
DB_CONNECTION=mariadb
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=bibliotheque
DB_USERNAME=root
DB_PASSWORD=
```

```bash
php artisan migrate
php artisan serve
```

L'API est disponible sur `http://127.0.0.1:8000/api/livres`.

## Lancer le frontend

Ouvrir `frontend/index.html` avec Live Server (`http://127.0.0.1:5500`). L'origine `http://127.0.0.1:5500` est autorisée dans `backend/config/cors.php`.

## Routes de l'API

| Opération | Méthode | URL | Succès | Erreurs |
|---|---|---|---|---|
| Lister | GET | `/api/livres` | 200 | |
| Consulter | GET | `/api/livres/{id}` | 200 | 404 |
| Créer | POST | `/api/livres` | 201 | 422 |
| Modifier (complet) | PUT | `/api/livres/{id}` | 200 | 404, 422 |
| Modifier (partiel) | PATCH | `/api/livres/{id}` | 200 | 404, 422 |
| Supprimer | DELETE | `/api/livres/{id}` | 200 | 404 |

En-tête à envoyer : `Accept: application/json`.

## Auteur

Basma Bahakki, Licence Développement Web Full Stack et DevOps, FST Marrakech.