# 📁 Structure du Projet - Guide de Modification

## 🎯 Organisation des Fichiers

```
src/
├── components/
│   ├── LoginForm.tsx              # Formulaire de connexion
│   ├── Sidebar.tsx                # Barre de navigation (auto-gérée via constantes)
│   ├── Dashboard.tsx              # Tableau de bord administrateur
│   ├── ReservationForm.tsx        # Formulaire de réservation pour enseignants
│   ├── ReservationsTable.tsx      # Tableau des réservations avec noms d'enseignants
│   ├── ResourceManager.tsx        # Gestion salles/matériel (édition nom + photo)
│   └── StatsPanel.tsx             # Panneau de statistiques
├── data/
│   └── initialData.ts             # ⭐ TOUTES LES DONNÉES INITIALES
├── constants/
│   └── navigation.ts              # ⭐ CONFIGURATION DE LA NAVIGATION
├── utils/
│   └── helpers.ts                 # ⭐ FONCTIONS RÉUTILISABLES
├── types.ts                       # Types TypeScript
├── App.tsx                        # Application principale
├── index.css                      # Styles
└── main.tsx                       # Point d'entrée
```

## 🚀 Comment Modifier les Données

### 1️⃣ Ajouter/Modifier des Utilisateurs
**Fichier:** `src/data/initialData.ts`
```typescript
const initialUsers: User[] = [
  { id: 1, nom: 'tankeu', prenom: 'trésor', email: 'tresor.tankeu@ecole.fr', role: 'enseignant' },
  { id: 2, nom: 'teffo', prenom: 'donald', email: 'donald.teffo@ecole.fr', role: 'administrateur' },
  // Ajoutez ici de nouveaux utilisateurs
];
```

### 2️⃣ Ajouter/Modifier des Salles
**Fichier:** `src/data/initialData.ts`
```typescript
const initialRooms: Room[] = [
  { id: 1, nom: 'spider', capacite: 35, statut: 'Disponible', photo: 'URL_IMAGE' },
  // Ajoutez ici de nouvelles salles
];
```

### 3️⃣ Ajouter/Modifier du Matériel
**Fichier:** `src/data/initialData.ts`
```typescript
const initialEquipment: Equipment[] = [
  { id: 1, nom: 'Projecteur HD', statut: 'Disponible', photo: 'URL_IMAGE' },
  // Ajoutez ici du nouveau matériel
];
```

### 4️⃣ Ajouter des Matières
**Fichier:** `src/data/initialData.ts`
```typescript
const subjects: Subject[] = [
  { id: 1, nom: 'algèbre linéaire', code: 'MATH' },
  // Ajoutez ici de nouvelles matières
];
```

## 🎨 Comment Modifier la Navigation

**Fichier:** `src/constants/navigation.ts`

Pour ajouter une nouvelle section:
```typescript
export const NAV_ITEMS = [
  { key: 'dashboard', label: 'Tableau de bord', role: 'administrateur' },
  { key: 'reservation', label: 'Nouvelle réservation', role: 'both' },
  { key: 'history', label: 'Mes réservations', role: 'enseignant' },
  { key: 'ma-nouvelle-section', label: 'Nouvelle Section', role: 'administrateur' }, // ← AJOUTER ICI
];
```

Les valeurs possibles pour `role` sont:
- `'administrateur'` : visible uniquement pour les admins
- `'enseignant'` : visible uniquement pour les enseignants
- `'both'` : visible pour tous

## 🔧 Comment Modifier les Composants

### ResourceManager (Salles & Matériel)
✅ **Déjà implémenté:**
- Voir et modifier le nom
- Voir et modifier la photo
- Changer le statut (Disponible/Occupée/Réservé)

**Fichier:** `src/components/ResourceManager.tsx`

### ReservationsTable (Historique)
✅ **Déjà implémenté:**
- Affiche le NOM de l'enseignant (pas juste l'ID)
- Liste toutes les réservations avec détails
- Filtrable par enseignant dans la vue personnelle

**Fichier:** `src/components/ReservationsTable.tsx`

## 🛠️ Utiliser les Utilitaires

Les fonctions réutilisables sont dans `src/utils/helpers.ts`:

```typescript
// Trouver le nom d'une ressource par ID
findNameById(1, rooms)

// Trouver le nom complet d'un enseignant
findTeacherName(userId, users)
```

## 📋 Types de Rôles

```typescript
// Enseignant
- Peut voir: "Nouvelle réservation" + "Mes réservations"
- Ne peut pas voir: "Tableau de bord", "Salles", "Matériel", "Statistiques"

// Administrateur
- Peut voir TOUT: tableau de bord, gestion des ressources, statistiques
- Ne voit PAS: "Mes réservations"
```

## 🚀 Lancer l'Application

```bash
npm run dev      # Développement (http://localhost:5174)
npm run build    # Build production
npm run preview  # Prévisualiser la production
```

## 📝 Connexions de Test

- **Enseignant:** `tresor.tankeu@ecole.fr`
- **Administrateur:** `donald.teffo@ecole.fr`

---

**💡 Conseil:** Pour chaque modification, tous les fichiers essentiels se trouvent dans:
- `src/data/` pour les données
- `src/constants/` pour la configuration
- `src/components/` pour l'UI
- `src/utils/` pour la logique réutilisable
