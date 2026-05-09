import { useState } from 'react';
import { Equipment, Room } from '../types';

interface ResourceManagerProps {
  title: string;
  items: Room[] | Equipment[];
  mode: 'room' | 'equipment';
  onUpdate: (item: Room | Equipment) => void;
}

export default function ResourceManager({ title, items, mode, onUpdate }: ResourceManagerProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [editPhoto, setEditPhoto] = useState('');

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

  const startEdit = (item: Room | Equipment) => {
    setEditingId(item.id);
    setEditName(item.nom);
    setEditPhoto(item.photo);
  };

  const saveEdit = (item: Room | Equipment) => {
    onUpdate({ ...item, nom: editName, photo: editPhoto });
    setEditingId(null);
  };

  return (
    <section className="panel">
      <h2 className="section-title">{title}</h2>
      <div className="card-grid-light">
        {items.map((item) => (
          <div key={item.id} className="resource-item">
            {editingId === item.id ? (
              <>
                <label style={{ gridColumn: '1 / -1' }}>
                  Photo URL
                  <input
                    type="text"
                    value={editPhoto}
                    onChange={(e) => setEditPhoto(e.target.value)}
                  />
                </label>
                {editPhoto && <img src={editPhoto} alt="preview" style={{ gridColumn: '1 / -1', height: '120px', borderRadius: '12px' }} />}
                <label style={{ gridColumn: '1 / -1' }}>
                  Nom
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                  />
                </label>
                <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '8px' }}>
                  <button type="button" onClick={() => saveEdit(item)}>Enregistrer</button>
                  <button type="button" className="secondary" onClick={() => setEditingId(null)}>Annuler</button>
                </div>
              </>
            ) : (
              <>
                <img src={item.photo} alt={item.nom} />
                <div className="resource-item-details">
                  <strong>{item.nom}</strong>
                  {'capacite' in item && <span>Capacité : {item.capacite}</span>}
                  <span>
                    Statut : <strong>{item.statut}</strong>
                  </span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button type="button" className="secondary" onClick={() => toggleStatus(item)}>
                      {mode === 'room' ? 'Disponibilité' : 'Statut'}
                    </button>
                    <button type="button" className="secondary" onClick={() => startEdit(item)}>Modifier</button>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
