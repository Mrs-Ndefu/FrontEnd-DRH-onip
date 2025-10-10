import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  FaUsers, 
  FaCalendarCheck, 
  FaSignOutAlt, 
  FaBriefcase, 
  FaUmbrellaBeach, 
  FaMoneyBillWave, 
  FaChartLine, 
  FaChalkboardTeacher, 
  FaTachometerAlt 
} from 'react-icons/fa';

const Navigation = ({ onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();

  
    const handleLogout = () => {
      localStorage.removeItem('currentUser'); // Supprime l’utilisateur
      if (onLogout) onLogout(); // Met à jour l’état dans App.js
      navigate('/login', { replace: true }); // Redirige immédiatement
    };
  

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: '/', label: 'Tableau de bord', icon: <FaTachometerAlt /> },
    { path: '/Employes', label: 'Employés', icon: <FaUsers /> },
    { path: '/Presences', label: 'Présences', icon: <FaCalendarCheck /> },
    { path: '/Recrutement', label: 'Recrutement', icon: <FaBriefcase /> },
    { path: '/Conges', label: 'Congés', icon: <FaUmbrellaBeach /> },
    { path: '/Paie', label: 'Rémunération', icon: <FaMoneyBillWave /> },
    { path: '/Evaluation', label: 'Évaluation & Performance', icon: <FaChartLine /> },
    { path: '/Formation', label: 'Formation', icon: <FaChalkboardTeacher /> },
  ];

  return (
    <div
      className="d-flex flex-column shadow"
      style={{ width: '250px', backgroundColor: '#f8f9fa', height: '100%' }}
    >
      {/* Liens de navigation */}
      <nav className="flex-grow-1 overflow-auto px-2 pt-2">
        <ul className="nav flex-column mb-0">
          {navItems.map((item, index) => (
            <li key={index} className="nav-item mb-1">
              <Link
                to={item.path}
                className="nav-link d-flex align-items-center rounded"
                style={{
                  padding: '10px',
                  backgroundColor: isActive(item.path) ? '#38ADF8' : 'transparent',
                  color: isActive(item.path) ? 'white' : 'black',
                  fontSize: '0.95rem',
                  transition: 'all 0.3s ease',
                }}
              >
                <span className="me-2">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer avec bouton Déconnexion */}
     <li className="nav-item mt-auto">
  <button
    onClick={handleLogout}
    className="nav-link d-flex align-items-center rounded w-100 text-start"
    style={{
      padding: '10px',
      backgroundColor: 'transparent',
      color: 'black',
      fontSize: '0.95rem',
      border: 'none',
    }}
  >
    <FaSignOutAlt className="me-2" /> Quitter
  </button>
</li>


      {/* Hover style */}
      <style>{`
        .nav-link:hover {
          background-color: #cce5ff !important;
          color: #007bff !important;
        }
      `}</style>
    </div>
  );
};

export default Navigation;
