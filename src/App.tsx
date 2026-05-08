import { useMemo, useState } from 'react';
import { Equipment, Reservation, Room, Role, Subject, User } from './types';
import LoginForm from './components/LoginForm';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ReservationForm from './components/ReservationForm';
import ReservationsTable from './components/ReservationsTable';
import ResourceManager from './components/ResourceManager';
import StatsPanel from './components/StatsPanel';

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

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [equipment, setEquipment] = useState<Equipment[]>(initialEquipment);
  const [reservations, setReservations] = useState<Reservation[]>(initialReservations);
  const [view, setView] = useState<'dashboard' | 'reservation' | 'rooms' | 'equipment' | 'stats'>('dashboard');
  const [message, setMessage] = useState<string>('Bienvenue dans le portail de gestion des ressources.');

  const openReservations = useMemo(
    () => reservations.filter((reservation) => reservation.statut !== 'Refusée'),
    [reservations],
  );

  const roomSummary = useMemo(
    () => ({
      total: rooms.length,
      available: rooms.filter((room) => room.statut === 'Disponible').length,
      occupied: rooms.filter((room) => room.statut === 'Occupée').length,
    }),
    [rooms],
  );

  const equipmentSummary = useMemo(
    () => ({
      total: equipment.length,
      available: equipment.filter((item) => item.statut === 'Disponible').length,
      reserved: equipment.filter((item) => item.statut === 'Réservé').length,
      unavailable: equipment.filter((item) => item.statut === 'Indisponible').length,
    }),
    [equipment],
  );

  const addReservation = (data: Omit<Reservation, 'id' | 'statut'>) => {
    const conflict = reservations.some((reservation) => {
      const sameDate = reservation.date === data.date;
      const overlap = reservation.heureDebut < data.heureFin && data.heureDebut < reservation.heureFin;
      return sameDate && overlap && (reservation.salleId === data.salleId || reservation.materielId === data.materielId);
    });

    if (conflict) {
      setMessage('Conflit détecté : salle ou matériel déjà réservé sur ce créneau.');
      return false;
    }

    const nextId = reservations.length ? Math.max(...reservations.map((item) => item.id)) + 1 : 1;
    setReservations((prev) => [
      ...prev,
      {
        id: nextId,
        statut: 'En attente',
        ...data,
      },
    ]);
    setMessage('Réservation bien enregistrée. Un administrateur peut la valider.');
    return true;
  };

  const updateRoom = (updatedRoom: Room) => {
    setRooms((prev) => prev.map((room) => (room.id === updatedRoom.id ? updatedRoom : room)));
  };

  const updateEquipment = (updatedEquipment: Equipment) => {
    setEquipment((prev) => prev.map((item) => (item.id === updatedEquipment.id ? updatedEquipment : item)));
  };

  const handleLogout = () => {
    setUser(null);
    setView('dashboard');
    setMessage('Déconnecté. Veuillez vous reconnecter pour accéder à l’interface.');
  };

  if (!user) {
    return <LoginForm users={initialUsers} onLogin={setUser} />;
  }

  return (
    <div className="app-shell">
      <Sidebar role={user.role} activeView={view} onNavigate={setView} onLogout={handleLogout} user={user} />
      <main className="main-panel">
        <header className="main-header">
          <div>
            <h1>Gestion des ressources pédagogiques</h1>
            <p>{message}</p>
          </div>
          <div className="user-chip">
            <span>{user.prenom} {user.nom}</span>
            <small>{user.role === 'administrateur' ? 'Administrateur' : 'Enseignant'}</small>
          </div>
        </header>

        {view === 'dashboard' && (
          <Dashboard
            rooms={rooms}
            equipment={equipment}
            reservations={openReservations}
            roomSummary={roomSummary}
            equipmentSummary={equipmentSummary}
          />
        )}

        {view === 'reservation' && (
          <ReservationForm
            user={user}
            rooms={rooms}
            equipment={equipment}
            subjects={subjects}
            onSubmit={addReservation}
          />
        )}

        {view === 'rooms' && (
          <ResourceManager
            title="Gestion des salles"
            items={rooms}
            mode="room"
            onUpdate={(item) => updateRoom(item as Room)}
          />
        )}

        {view === 'equipment' && (
          <ResourceManager
            title="Gestion du matériel"
            items={equipment}
            mode="equipment"
            onUpdate={(item) => updateEquipment(item as Equipment)}
          />
        )}

        {view === 'stats' && (
          <>
            <StatsPanel
              rooms={rooms}
              equipment={equipment}
              reservations={openReservations}
            />
            <ReservationsTable reservations={reservations} rooms={rooms} equipment={equipment} subjects={subjects} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
