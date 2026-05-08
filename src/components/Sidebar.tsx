import { Role, User } from '../types';

interface SidebarProps {
  role: Role;
  activeView: string;
  onNavigate: (view: 'dashboard' | 'reservation' | 'rooms' | 'equipment' | 'stats') => void;
  onLogout: () => void;
  user: User;
}

const navItems = [
  { key: 'dashboard', label: 'Tableau de bord' },
  { key: 'reservation', label: 'Nouvelle réservation' },
  { key: 'rooms', label: 'Salles' },
  { key: 'equipment', label: 'Matériel' },
  { key: 'stats', label: 'Statistiques' },
];

export default function Sidebar({ role, activeView, onNavigate, onLogout, user }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div>
        <h2>Gestion Salles</h2>
        <p>Bienvenue, {user.prenom}</p>
      </div>
      <div>
        {navItems.map((item) => {
          if (item.key === 'stats' && role !== 'administrateur') {
            return null;
          }
          return (
            <button
              key={item.key}
              className={`nav-link ${activeView === item.key ? 'active' : ''}`}
              onClick={() => onNavigate(item.key as any)}
              type="button"
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div style={{ marginTop: '24px' }}>
        <button className="nav-link secondary" type="button" onClick={onLogout}>
          Déconnexion
        </button>
      </div>
    </aside>
  );
}
