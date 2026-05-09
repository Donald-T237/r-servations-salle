import { User } from '../types';

export const findNameById = <T extends { id: number; nom: string }>(id: number, items: T[]): string => {
  return items.find((item) => item.id === id)?.nom ?? 'N/A';
};

export const findTeacherName = (userId: number, users: User[]): string => {
  const user = users.find((u) => u.id === userId);
  return user ? `${user.prenom} ${user.nom}` : `Enseignant #${userId}`;
};
