import { Equipment, Reservation, Room } from '../types';

interface StatsPanelProps {
  rooms: Room[];
  equipment: Equipment[];
  reservations: Reservation[];
}

export default function StatsPanel({ rooms, equipment, reservations }: StatsPanelProps) {
  const percentOccupied = rooms.length ? Math.round((rooms.filter((room) => room.statut === 'Occupée').length / rooms.length) * 100) : 0;
  const percentReserved = equipment.length ? Math.round((equipment.filter((item) => item.statut === 'Réservé').length / equipment.length) * 100) : 0;

  return (
    <section className="panel">
      <h2 className="section-title">Tableau de bord statistique</h2>
      <div className="cards-grid">
        <div className="card">
          <strong>{reservations.length}</strong>
          <span>Réservations actives</span>
        </div>
        <div className="card">
          <strong>{percentOccupied}%</strong>
          <span>Salles occupées</span>
        </div>
        <div className="card">
          <strong>{percentReserved}%</strong>
          <span>Matériel réservé</span>
        </div>
        <div className="card">
          <strong>{equipment.filter((item) => item.statut === 'Disponible').length}</strong>
          <span>Matériel disponible</span>
        </div>
      </div>
    </section>
  );
}
