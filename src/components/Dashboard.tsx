import { Equipment, Reservation, Room } from '../types';

interface DashboardProps {
  rooms: Room[];
  equipment: Equipment[];
  reservations: Reservation[];
  roomSummary: { total: number; available: number; occupied: number };
  equipmentSummary: { total: number; available: number; reserved: number; unavailable: number };
}

export default function Dashboard({ rooms, equipment, reservations, roomSummary, equipmentSummary }: DashboardProps) {
  return (
    <>
      <section className="panel cards-grid">
        <div className="card">
          <strong>{roomSummary.total}</strong>
          <span>Salles suivies</span>
        </div>
        <div className="card">
          <strong>{equipmentSummary.total}</strong>
          <span>Matériels enregistrés</span>
        </div>
        <div className="card">
          <strong>{reservations.length}</strong>
          <span>Réservations actives</span>
        </div>
        <div className="card">
          <strong>{equipmentSummary.available}</strong>
          <span>Matériel disponible</span>
        </div>
      </section>

      <section className="panel">
        <h2 className="section-title">Disponibilités et inventaire</h2>
        <div className="cards-grid">
          <div className="card">
            <strong>{roomSummary.available}</strong>
            <span>Salles disponibles</span>
          </div>
          <div className="card">
            <strong>{roomSummary.occupied}</strong>
            <span>Salles occupées</span>
          </div>
          <div className="card">
            <strong>{equipmentSummary.reserved}</strong>
            <span>Matériel réservé</span>
          </div>
          <div className="card">
            <strong>{equipmentSummary.unavailable}</strong>
            <span>Matériel indisponible</span>
          </div>
        </div>
      </section>

      <section className="panel">
        <h2 className="section-title">Réservations récentes</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Réservation</th>
                <th>Date</th>
                <th>Heure</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {reservations.slice(0, 5).map((reservation) => (
                <tr key={reservation.id}>
                  <td>Réservation #{reservation.id}</td>
                  <td>{reservation.date}</td>
                  <td>{reservation.heureDebut} - {reservation.heureFin}</td>
                  <td>
                    <span className={`status-chip ${reservation.statut === 'Validée' ? 'available' : 'reserved'}`}>
                      {reservation.statut}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
