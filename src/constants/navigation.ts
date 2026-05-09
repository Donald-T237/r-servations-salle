// Navigation items configuration
export const NAV_ITEMS = [
  { key: 'dashboard', label: 'Tableau de bord', role: 'administrateur' },
  { key: 'reservation', label: 'Nouvelle réservation', role: 'both' },
  { key: 'history', label: 'Mes réservations', role: 'enseignant' },
  { key: 'rooms', label: 'Salles', role: 'administrateur' },
  { key: 'equipment', label: 'Matériel', role: 'administrateur' },
  { key: 'stats', label: 'Statistiques', role: 'administrateur' },
] as const;

// Helper to filter nav items by role
export const getNavItemsByRole = (role: 'administrateur' | 'enseignant') => {
  return NAV_ITEMS.filter(item => item.role === 'both' || item.role === role);
};
