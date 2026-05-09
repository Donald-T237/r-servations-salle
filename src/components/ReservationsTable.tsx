import { Equipment, Reservation, Room, Subject, User } from '../types';
import { findNameById, findTeacherName } from '../utils/helpers';

interface ReservationsTableProps {
  reservations: Reservation[];
  rooms: Room[];
  equipment: Equipment[];
  subjects: Subject[];
  users?: User[];
}

export default function ReservationsTable({ reservations, rooms, equipment, subjects, users = [] }: ReservationsTableProps) {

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
                <td>{findTeacherName(reservation.userId, users)}</td>
                <td>{findNameById(reservation.salleId, rooms)}</td>
                <td>{findNameById(reservation.materielId, equipment)}</td>
                <td>{findNameById(reservation.matiereId, subjects)}</td>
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
