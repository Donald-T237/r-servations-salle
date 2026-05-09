import { FormEvent, useState } from 'react';
import { User } from '../types';

interface LoginFormProps {
  users: User[];
  onLogin: (user: User) => void;
}

export default function LoginForm({ users, onLogin }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const selected = users.find((item) => item.email === email.trim());
    if (!selected) {
      setError('Adresse e-mail inconnue.');
      return;
    }
    setError('');
    onLogin(selected);
  };

  return (
    <div className="login-shell">
      <div className="login-panel">
        <h2>Connexion au portail</h2>
        <p>Authentifiez-vous pour accéder à la gestion des salles et du matériel pédagogique.</p>
        <form onSubmit={handleSubmit} className="form-grid">
          <label>
            Adresse e-mail
            <input
              type="email"
              required
              value={email}
              placeholder="donald.teffo@ecole.fr"
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          {error && <div className="notification-box">{error}</div>}
          <div className="login-actions">
            <button type="submit">Se connecter</button>
          </div>
        </form>
      </div>
    </div>
  );
}
