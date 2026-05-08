import { FormEvent, useState } from 'react';
import { Equipment, Room, Subject, User } from '../types';

interface ReservationFormProps {
  user: User;
  rooms: Room[];
  equipment: Equipment[];
  subjects: Subject[];
  onSubmit: (payload: {
    userId: number;
    salleId: number;
    materielId: number;
    matiereId: number;
    date: string;
    heureDebut: string;
    heureFin: string;
    objectif: string;
    nbEtudiants: number;
  }) => boolean;
}

export default function ReservationForm({ user, rooms, equipment, subjects, onSubmit }: ReservationFormProps) {
  const [date, setDate] = useState('2026-05-10');
  const [heureDebut, setHeureDebut] = useState('08:30');
  const [heureFin, setHeureFin] = useState('10:00');
  const [salleId, setSalleId] = useState(rooms[0]?.id ?? 0);
  const [materielId, setMaterielId] = useState(equipment[0]?.id ?? 0);
  const [matiereId, setMatiereId] = useState(subjects[0]?.id ?? 0);
  const [objectif, setObjectif] = useState('Séance de synthèse et échange interactif.');
  const [nbEtudiants, setNbEtudiants] = useState(20);
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const success = onSubmit({
      userId: user.id,
      salleId,
      materielId,
      matiereId,
      date,
      heureDebut,
      heureFin,
      objectif,
      nbEtudiants,
    });
    setFeedback(success ? 'Demande envoyée avec succès.' : 'Impossible de soumettre la réservation.');
  };

  return (
    <section className="panel">
      <h2 className="section-title">Formulaire de réservation</h2>
      <p>Soumettez une demande structurée pour réserver une salle et le matériel associé.</p>
      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Nom
          <input type="text" disabled value={user.nom} />
        </label>
        <label>
          Prénom
          <input type="text" disabled value={user.prenom} />
        </label>
        <label>
          Matière
          <select value={matiereId} onChange={(event) => setMatiereId(Number(event.target.value))}>
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>{subject.nom}</option>
            ))}
          </select>
        </label>
        <label>
          Salle
          <select value={salleId} onChange={(event) => setSalleId(Number(event.target.value))}>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>{room.nom} ({room.statut})</option>
            ))}
          </select>
        </label>
        <label>
          Matériel
          <select value={materielId} onChange={(event) => setMaterielId(Number(event.target.value))}>
            {equipment.map((item) => (
              <option key={item.id} value={item.id}>{item.nom} ({item.statut})</option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
        </label>
        <label>
          Heure de début
          <input type="time" value={heureDebut} onChange={(event) => setHeureDebut(event.target.value)} required />
        </label>
        <label>
          Heure de fin
          <input type="time" value={heureFin} onChange={(event) => setHeureFin(event.target.value)} required />
        </label>
        <label>
          Objectif du cours
          <textarea value={objectif} onChange={(event) => setObjectif(event.target.value)} rows={4} required />
        </label>
        <label>
          Nombre d'étudiants
          <input
            type="number"
            min="1"
            value={nbEtudiants}
            onChange={(event) => setNbEtudiants(Number(event.target.value))}
          />
        </label>
      </form>
      <div style={{ marginTop: '18px' }}>
        <button type="submit">Envoyer la réservation</button>
      </div>
      {feedback && <div className="notification-box">{feedback}</div>}
    </section>
  );
}
