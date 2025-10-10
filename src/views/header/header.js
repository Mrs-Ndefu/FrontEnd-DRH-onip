import React from 'react';
import logo from '../../onip.png';

const Header = ({ currentUser }) => {
  return (
    <header
      className="w-100 d-flex justify-content-between align-items-center px-4"
      style={{
        height: '70px',
        background: 'rgba(255, 255, 255, 0.6)', 
        color: '#38ADF8',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        backdropFilter: 'blur(10px)', 
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        transition: 'background 0.3s ease'
      }}
    >
      
      <div className="d-flex align-items-center">
        <img src={logo} alt="Logo" width="100" height="120" className="me-3" />
        <h4 className="m-0 fw-bold" style={{ color: '#38ADF8', fontSize:'Uppercase' }}>
                Gestion de Ressources Humaines 

        </h4>
      </div>

      {currentUser && (
        <span
          style={{
            fontWeight: 'bold',
            fontSize: '1.1rem',
            color: '#38ADF8',
          }}
        >
          {currentUser.name}
        </span>
      )}
    </header>
  );
};

export default Header;
