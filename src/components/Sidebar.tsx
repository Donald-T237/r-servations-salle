import { Role, User } from '../types';
import { getNavItemsByRole } from '../constants/navigation';

interface SidebarProps {
  role: Role;
  activeView: string;
  onNavigate: (view: 'dashboard' | 'reservation' | 'rooms' | 'equipment' | 'stats' | 'history') => void;
  onLogout: () => void;
  user: User;
}

export default function Sidebar({ role, activeView, onNavigate, onLogout, user }: SidebarProps) {
  const navItems = getNavItemsByRole(role);

  return (
    <aside className="sidebar">
      <div>
        <h2>Gestion Salles</h2>
        <p>Bienvenue, {user.prenom}</p>
      </div>
        {navItems.map((item) => (
          <button
            key={item.key}
            className={`nav-link ${activeView === item.key ? 'active' : ''}`}
            onClick={() => onNavigate(item.key as any)}
            type="button"
          >
            {item.label}
          </button>
        ))}
      <div style={{ marginTop: '24px' }}>
        <button className="nav-link secondary" type="button" onClick={onLogout}>
          Déconnexion
        </button>
      </div>
    </aside>
  );
}
