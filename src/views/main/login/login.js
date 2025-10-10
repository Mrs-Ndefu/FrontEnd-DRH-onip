import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser, FaLock } from 'react-icons/fa';

const Login = ({ setCurrentUser }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem('users'));
    if (!existing || existing.length === 0) {
      localStorage.setItem(
        'users',
        JSON.stringify([
          { email: 'admin@onip.com', password: 'admin123', name: 'Admin' },
          { email: 'user@onip.com', password: 'user123', name: 'User' },
        ])
      );
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password
    );

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      setCurrentUser(user); // <-- mise à jour immédiate de l'état
      navigate('/', { replace: true }); // <-- redirection immédiate
    } else {
      setError('Email ou mot de passe incorrect');
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <form onSubmit={handleLogin} className="p-4 shadow rounded" style={{ width: '350px' }}>
        <h3 className="text-center mb-4" style={{ color: '#38ADF8' }}>
          Connexion
        </h3>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="mb-3 position-relative">
          <FaUser
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              color: '#38ADF8',
              fontSize: 14,
            }}
          />
          <input
            type="email"
            className="form-control ps-5"
            placeholder="Email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (error) setError(''); }}
            required
            autoFocus
          />
        </div>

        <div className="mb-3 position-relative">
          <FaLock
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              color: '#38ADF8',
              fontSize: 14,
            }}
          />
          <input
            type="password"
            className="form-control ps-5"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => { setPassword(e.target.value); if (error) setError(''); }}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100 mb-2">
          Se connecter
        </button>

        <div className="d-flex justify-content-between" style={{ fontSize: '0.85rem' }}>
          <span style={{ color: '#38ADF8', cursor: 'pointer' }}>Mot de passe oublié ?</span>
          <span style={{ color: '#38ADF8', cursor: 'pointer' }}>Créer un compte</span>
        </div>
      </form>
    </div>
  );
};

export default Login;
