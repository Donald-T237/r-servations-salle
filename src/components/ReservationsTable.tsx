import { Equipment, Reservation, Room, Subject } from '../types';

interface ReservationsTableProps {
  reservations: Reservation[];
  rooms: Room[];
  equipment: Equipment[];
  subjects: Subject[];
}

export default function ReservationsTable({ reservations, rooms, equipment, subjects }: ReservationsTableProps) {
  const findName = (id: number, items: { id: number; nom: string }[]) => items.find((item) => item.id === id)?.nom ?? 'N/A';

  return (
    <section className="panel">
      <h2 className="section-title">Historique des réservations</h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Enseignant</th>
              <th>Salle</th>
              <th>Matériel</th>
              <th>Matière</th>
              <th>Date</th>
              <th>Heures</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((reservation) => (
              <tr key={reservation.id}>
                <td>{reservation.id}</td>
                <td>{reservation.userId}</td>
                <td>{findName(reservation.salleId, rooms)}</td>
                <td>{findName(reservation.materielId, equipment)}</td>
                <td>{findName(reservation.matiereId, subjects)}</td>
                <td>{reservation.date}</td>
                <td>{reservation.heureDebut} - {reservation.heureFin}</td>
                <td>
                  <span className={`status-chip ${reservation.statut === 'Validée' ? 'available' : reservation.statut === 'En attente' ? 'reserved' : 'unavailable'}`}>{reservation.statut}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
