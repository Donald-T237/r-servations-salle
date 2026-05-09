import { Equipment, Reservation, Room, Subject, User } from '../types';

const initialUsers: User[] = [
  { id: 1, nom: 'tankeu', prenom: 'trésor', email: 'tresor.tankeu@ecole.fr', role: 'enseignant' },
  { id: 2, nom: 'teffo', prenom: 'donald', email: 'donald.teffo@ecole.fr', role: 'administrateur' },
];

const initialRooms: Room[] = [
  { id: 1, nom: 'spider', capacite: 35, statut: 'Disponible', photo: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=60' },
  { id: 2, nom: 'escor', capacite: 24, statut: 'Occupée', photo: 'https://images.unsplash.com/photo-1491933381335-2571c0d31ec2?auto=format&fit=crop&w=800&q=60' },
  { id: 3, nom: 'Laboratoire C', capacite: 20, statut: 'Disponible', photo: 'https://images.unsplash.com/photo-1581091215367-3e0cff27dcbc?auto=format&fit=crop&w=800&q=60' },
];

const initialEquipment: Equipment[] = [
  { id: 1, nom: 'Projecteur HD', statut: 'Disponible', photo: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=60' },
  { id: 2, nom: 'Ordinateur portable', statut: 'Réservé', photo: 'https://images.unsplash.com/photo-1517430816045-df4b7de11d1e?auto=format&fit=crop&w=800&q=60' },
  { id: 3, nom: 'Tablette tactile', statut: 'Indisponible', photo: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60' },
];

const subjects: Subject[] = [
  { id: 1, nom: 'algèbre linéaire', code: 'MATH' },
  { id: 2, nom: 'théorie de l\'information et codage', code: 'PHYS' },
  { id: 3, nom: 'dev mobile', code: 'HIST' },
];

const initialReservations: Reservation[] = [
  {
    id: 1,
    userId: 1,
    salleId: 2,
    materielId: 2,
    matiereId: 1,
    date: '2026-05-09',
    heureDebut: '09:00',
    heureFin: '10:30',
    objectif: 'Révision du chapitre fonctions',
    nbEtudiants: 28,
    statut: 'Validée',
  },
];

export { initialUsers, initialRooms, initialEquipment, subjects, initialReservations };
