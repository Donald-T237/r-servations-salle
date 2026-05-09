import { useMemo, useState } from 'react';
import { Equipment, Reservation, Room, Role, Subject, User } from './types';
import LoginForm from './components/LoginForm';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ReservationForm from './components/ReservationForm';
import ReservationsTable from './components/ReservationsTable';
import ResourceManager from './components/ResourceManager';
import StatsPanel from './components/StatsPanel';
import { initialUsers, initialRooms, initialEquipment, subjects, initialReservations } from './data/initialData';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [equipment, setEquipment] = useState<Equipment[]>(initialEquipment);
  const [reservations, setReservations] = useState<Reservation[]>(initialReservations);
  const [view, setView] = useState<'dashboard' | 'reservation' | 'rooms' | 'equipment' | 'stats' | 'history'>('dashboard');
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

  const handleLogin = (loggedUser: User) => {
    setUser(loggedUser);
    setView(loggedUser.role === 'administrateur' ? 'dashboard' : 'reservation');
  };


  if (!user) {
    return <LoginForm users={initialUsers} onLogin={handleLogin} />;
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

        {view === 'dashboard' && user.role === 'administrateur' && (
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

        {view === 'history' && user.role === 'enseignant' && (
          <ReservationsTable
            reservations={reservations.filter((r) => r.userId === user.id)}
            rooms={rooms}
            equipment={equipment}
            subjects={subjects}
            users={initialUsers}
          />
        )}

        {view === 'rooms' && user.role === 'administrateur' && (
          <ResourceManager
            title="Gestion des salles"
            items={rooms}
            mode="room"
            onUpdate={(item) => updateRoom(item as Room)}
          />
        )}

        {view === 'equipment' && user.role === 'administrateur' && (
          <ResourceManager
            title="Gestion du matériel"
            items={equipment}
            mode="equipment"
            onUpdate={(item) => updateEquipment(item as Equipment)}
          />
        )}

        {view === 'stats' && user.role === 'administrateur' && (
          <>
            <StatsPanel
              rooms={rooms}
              equipment={equipment}
              reservations={openReservations}
            />
            <ReservationsTable reservations={reservations} rooms={rooms} equipment={equipment} subjects={subjects} users={initialUsers} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
