export type Role = 'administrateur' | 'enseignant';

export interface User {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: Role;
}

export interface Room {
  id: number;
  nom: string;
  capacite: number;
  statut: 'Disponible' | 'Occupée';
  photo: string;
}

export interface Equipment {
  id: number;
  nom: string;
  statut: 'Disponible' | 'Réservé' | 'Indisponible';
  photo: string;
}

export interface Subject {
  id: number;
  nom: string;
  code: string;
}

export interface Reservation {
  id: number;
  userId: number;
  salleId: number;
  materielId: number;
  matiereId: number;
  date: string;
  heureDebut: string;
  heureFin: string;
  objectif: string;
  nbEtudiants: number;
  statut: 'Validée' | 'En attente' | 'Refusée';
}
