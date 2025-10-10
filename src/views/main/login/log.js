import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUsers, FaCalendarCheck, FaSignOutAlt } from 'react-icons/fa';
import logo from "../../../onip.png";

const Navigation = ({ onLogout }) => { // recevoir la fonction depuis App.js
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('currentUser'); // Supprime l’utilisateur
    if (onLogout) onLogout(); // Met à jour l’état dans App.js
    navigate('/login', { replace: true }); // Redirige immédiatement
  };

  return (
    <div className="d-flex flex-column vh-100 p-3 shadow" style={{ width: '250px', backgroundColor: '#f8f9fa' }}>
      <div className="d-flex align-items-center mb-5">
        <img src={logo} alt="Logo" width="100" height="100" className="me-2" />
        <h5 className="m-0" style={{ color: '#38ADF8' }}>Ressources Humaines</h5>
      </div>

      <nav className="flex-grow-1">
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <Link to="/" className="nav-link text-dark d-flex align-items-center">
              <FaUsers className="me-2" /> Employés
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link to="/Presences" className="nav-link text-dark d-flex align-items-center">
              <FaCalendarCheck className="me-2" /> Présences
            </Link>
          </li>
        </ul>
      </nav>

      <div className="mt-auto">
        <button
          className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center"
          onClick={handleLogout}
        >
          <FaSignOutAlt className="me-2" /> Déconnexion
        </button>
      </div>
    </div>
  );
};

export default Navigation;
