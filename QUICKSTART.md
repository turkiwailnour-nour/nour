# Guide de Démarrage Rapide - Gestion Fournisseurs

## Installation en 3 Étapes

### 1. Préparer l'environnement
```bash
# Créer un environnement virtuel
python -m venv venv

# Activer l'environnement
# Linux/Mac:
source venv/bin/activate
# Windows:
venv\Scripts\activate

# Installer les dépendances
pip install -r requirements.txt
```

### 2. Lancer l'application
```bash
# Méthode simple
python main.py

# Ou avec uvicorn (recommandé)
uvicorn main:app --reload
```

### 3. Accéder à l'application
Ouvrez votre navigateur à l'adresse: **http://localhost:8000**

L'application redirigera automatiquement vers le dashboard des fournisseurs.

## Premiers Pas

### Découvrir le Dashboard
1. La page d'accueil montre **tous vos fournisseurs regroupés par catégorie**
2. En haut à droite, vous trouverez des **statistiques clés**:
   - Total des fournisseurs
   - Nombre de catégories
   - Fournisseurs actifs

### Ajouter votre premier fournisseur
1. Cliquez sur le bouton **"Nouveau Fournisseur"** en haut à droite
2. Remplissez les champs obligatoires (marqués d'une *)
3. Catégories disponibles: meubles, matières premières, électronique, construction, services, quincaillerie
4. Cliquez sur **"Créer"**

Le nouveau fournisseur apparaîtra automatiquement dans le dashboard.

### Consulter un profil
1. Cliquez sur le nom d'un fournisseur ou sur **"Voir Profil"**
2. Naviguez entre les onglets:
   - **Informations**: Coordonnées et contact
   - **Fiscal**: Informations fiscales et paiement
   - **Notes**: Notes libres et commentaires

### Rechercher des fournisseurs
1. Utilisez la **barre de recherche** en haut de page
2. Tapez un nom, catégorie, ou information de contact
3. Appuyez sur **Entrée** ou cliquez sur la loupe

### Modifier ou supprimer
1. Sur le profil d'un fournisseur, cliquez sur **"Modifier"**
2. Apportez vos changements
3. Cliquez sur **"Mettre à jour"**

Pour supprimer, utilisez le bouton supprimer depuis la page d'édition.

## Structure des Données

### Champs Principaux

**Informations de Base**
- Nom du fournisseur
- Catégorie (dropdown)
- Personne de contact

**Contact**
- Téléphone
- Email (validé)
- Adresse complète

**Fiscal**
- NIF (Numéro d'Identification Fiscale)
- RC (Registre de Commerce)
- Conditions de paiement (15/30/45/60/90 jours)

**Statut**
- Actif (fournisseur actuellement utilisé)
- Inactif (fournisseur historique)
- Suspendu (fournisseur temporairement indisponible)

### Données d'exemple incluses
L'application contient **10 fournisseurs d'exemple** couvrant 6 catégories différentes pour vous aider à commencer.

## Fonctionnalités Clés

### 📊 Dashboard Intelligent
- Regroupement automatique par catégorie
- Statistiques en temps réel
- Aperçu rapide du statut de chaque fournisseur

### 🔍 Recherche Puissante
Recherche dans tous les champs:
- Noms et coordonnées
- Catégories
- Informations de contact
- Notes

### 🎨 Design Moderne
- Interface responsive (mobile, tablette, desktop)
- Thème professionnel avec Tailwind CSS
- Icônes distinctives par catégorie
- Design print-friendly

### 🔒 Sécurité
- Validation des entrées
- Protection XSS
- Gestion des erreurs robuste
- Types de données stricts avec Pydantic

### 🔮 Évolutivité
- Abstraction de stockage (JSON → Base de données)
- API REST complète
- Prêt pour l'authentification utilisateur
- Extension possible pour export PDF

## API REST

### Tester l'API
Accédez à la documentation interactive à: http://localhost:8000/docs

### Endpoints principaux

```bash
# Lister tous les fournisseurs
curl http://localhost:8000/api/suppliers

# Créer un fournisseur
curl -X POST http://localhost:8000/api/suppliers \
  -H "Content-Type: application/json" \
  -d '{"name":"Fournisseur Test","category":"meubles","contact_person":"Jean Dupont","phone":"+33 1 23 45 67 89","email":"test@example.com","address":"123 Rue Test","status":"actif"}'

# Chercher des fournisseurs
curl "http://localhost:8000/api/suppliers/search?q=electro"
```

## Configuration

### Fichier de données
Les données sont stockées dans: `data/suppliers.json`

Vous pouvez:
- Modifier directement le fichier (avec l'application arrêtée)
- Importer des données depuis d'autres sources
- Sauvegarder régulièrement le fichier

### Variables d'environnement
Créez un fichier `.env`:
```bash
PORT=8000
HOST=0.0.0.0
DEBUG=true
DATA_FILE=data/suppliers.json
```

## Commandes Utiles

```bash
# Installer les dépendances
pip install -r requirements.txt

# Lancer en mode développement
python main.py

# Lancer avec rechargement automatique
uvicorn main:app --reload

# Tester la connexion API
curl http://localhost:8000/api/suppliers

# Vérifier la base de données
cat data/suppliers.json
```

## Problèmes Courants

### "Port 8000 déjà utilisé"
Changez le port dans main.py ou utilisez:
```bash
uvicorn main:app --reload --port 8001
```

### "Module not found"
Assurez-vous que votre environnement virtuel est activé:
```bash
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate      # Windows
```

### "Fichier JSON introuvable"
Vérifiez que `data/suppliers.json` existe:
```bash
cp data/suppliers.json.example data/suppliers.json
```

## Next Steps

1. **Explorer** les données d'exemple pour comprendre la structure
2. **Ajouter** vos propres fournisseurs
3. **Personnaliser** les catégories dans `app/core/models.py`
4. **Styliser** le design avec Tailwind CSS
5. **Migrer** vers une base de données SQL (voir docs)

## Ressources

- **Documentation API**: http://localhost:8000/docs
- **Fichier de données**: `data/suppliers.json`
- **Modèles**: `app/core/models.py`
- **Templates HTML**: `app/templates/`

## Support

- Voir le README.md complet pour la documentation détaillée
- Consulter FEATURES.md pour la liste complète des fonctionnalités
- Vérifier les logs en cas de problème
- Accéder à /test-data pour diagnostiquer les problèmes de données

---

**Prêt pour l'utilisation en production !**

Le système est stable, sécurisé et prêt à gérer votre base de fournisseurs. Commencez à ajouter vos fournisseurs dès maintenant !