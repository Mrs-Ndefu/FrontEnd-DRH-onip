import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import EmployeeForm from './views/main/employe/EmployeeForm';
import PresenceForm from './views/main/presence/Presence';
import Login from './views/main/login/login';
import Navigation from './views/main/Navigation/Navigation';
import Header from './views/header/header';
import Recrutement from './views/main/recrutement/recrutement';
import Conges from './views/main/conge/conge';
import Evaluation from './views/main/Evaluation/evaluation';
import Formations from './views/main/formation/formation';
import Paie from './views/main/paie/paie';
import Dashboard from './views/main/dashboard/dasboard';

const App = () => {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem('currentUser'))
  );

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  };

  return (
    <Router>
      <div className="d-flex flex-column" style={{ height: '100vh' }}>
        {/* Header */}
        {currentUser && <Header currentUser={currentUser} />}

        <div className="d-flex flex-grow-1" style={{ overflow: 'hidden', minHeight: 0 }}>
          {currentUser && <Navigation onLogout={handleLogout} />}

          <div className="flex-grow-1" style={{ padding: '10px', overflowY: 'auto', minHeight: 0 }}>
            <Routes>

              <Route
                path="/login"
                element={
                  !currentUser ? <Login setCurrentUser={setCurrentUser} /> : <Navigate to="/" />
                }
              />

              <Route
                path="/Employes"
                element={currentUser ? <EmployeeForm /> : <Navigate to="/login" />}
              />

              <Route
                path="/Presences"
                element={currentUser ? <PresenceForm /> : <Navigate to="/login" />}
              />

              <Route
                path="/Recrutement"
                element={currentUser ? <Recrutement /> : <Navigate to="/login" />}
              />

              <Route
                path="/conges"
                element={currentUser ? <Conges /> : <Navigate to="/login" />}
              />

              <Route
                path="/Evaluation"
                element={currentUser ? <Evaluation /> : <Navigate to="/login" />}
              />

              <Route
                path="/Formation"
                element={currentUser ? <Formations /> : <Navigate to="/login" />}
              />

              <Route
                path="/"
                element={currentUser ? <Dashboard /> : <Navigate to="/login" />}
              />

              <Route
                path="/Paie"
                element={currentUser ? <Paie /> : <Navigate to="/login" />}
              />

            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
};

export default App;
