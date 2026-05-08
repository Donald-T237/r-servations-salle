import { Equipment, Room } from '../types';

interface ResourceManagerProps {
  title: string;
  items: Room[] | Equipment[];
  mode: 'room' | 'equipment';
  onUpdate: (item: Room | Equipment) => void;
}

export default function ResourceManager({ title, items, mode, onUpdate }: ResourceManagerProps) {
  const toggleStatus = (item: Room | Equipment) => {
    if (mode === 'room') {
      const room = item as Room;
      const nextStatus = room.statut === 'Disponible' ? 'Occupée' : 'Disponible';
      onUpdate({ ...room, statut: nextStatus });
    } else {
      const equipment = item as Equipment;
      const nextStatus = equipment.statut === 'Disponible' ? 'Réservé' : 'Disponible';
      onUpdate({ ...equipment, statut: nextStatus });
    }
  };

  return (
    <section className="panel">
      <h2 className="section-title">{title}</h2>
      <div className="card-grid-light">
        {items.map((item) => (
          <div key={item.id} className="resource-item">
            <img src={item.photo} alt={item.nom} />
            <div className="resource-item-details">
              <strong>{item.nom}</strong>
              {'capacite' in item && <span>Capacité : {item.capacite}</span>}
              <span>
                Statut : <strong>{item.statut}</strong>
              </span>
              <button type="button" className="secondary" onClick={() => toggleStatus(item)}>
                {mode === 'room' ? 'Changer disponibilité' : 'Changer statut'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
