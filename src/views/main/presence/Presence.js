import React, { useState } from 'react';
import { Table, Button, Alert, Card, Form, Row, Col } from 'react-bootstrap';

export default function PresenceForm() {
  const [status, setStatus] = useState('En attente du scan...');
  const [employe, setEmploye] = useState(null);
  const [attendances, setAttendances] = useState([]);

  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return now.toISOString().slice(0, 7); // "YYYY-MM"
  });

  const [searchTerm, setSearchTerm] = useState('');

  const handleMonthChange = (e) => {
    setSelectedMonth(e.target.value);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const detectFingerPrint = async () => {
    setStatus("Scan en cours...");

    try {
      const response = await fetch('http://localhost:5000/scan');
      const data = await response.json();

      if (data.found) {
        setEmploye(data.employe);
        setStatus("✅ Présence enregistrée");

        const now = new Date();
        const dateISO = now.toISOString();

        setAttendances([
          ...attendances,
          {
            nom: data.employe.nom,
            poste: data.employe.poste,
            datetime: dateISO,
            present: true,
          },
        ]);
      } else {
        setEmploye(null);
        setStatus("❌ Empreinte non reconnue");
      }
    } catch (error) {
      setStatus("❌ Erreur de connexion avec le capteur");
    }
  };

  // Filtrer selon le mois sélectionné
  const filteredAttendances = attendances.filter(a =>
    a.datetime.startsWith(selectedMonth)
  );

  // Appliquer le filtre de recherche sur le nom (insensible à la casse)
  const searchedAttendances = filteredAttendances.filter(a =>
    a.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calcul des statistiques sur le résultat filtré
  const nbPresents = searchedAttendances.filter(a => a.present).length;
  const nbAbsents = searchedAttendances.filter(a => !a.present).length;

  return (
    <div className="container mt-4 ">
      <h4 style={{ color: '#38ADF8' }}>🧍Gestion de Présence </h4>
      <p className="text-muted">
        📅 {new Date().toLocaleDateString()} — 🕒 {new Date().toLocaleTimeString()}
      </p>

      <Button variant="primary" onClick={detectFingerPrint} className=''>
        📲 Scanner l’empreinte
      </Button>

      <Alert
        variant={
          status.includes("✅")
            ? "success"
            : status.includes("❌")
            ? "danger"
            : "info"
        }
        className="mt-3"
      >
        {status}
      </Alert>

      {employe && (
        <Card className="mb-4">
          <Card.Body>
            <Card.Title>👤 Employé reconnu</Card.Title>
            <Card.Text>
              <strong>Nom :</strong> {employe.nom} <br />
              <strong>Poste :</strong> {employe.poste} <br />
              <strong>Département :</strong> {employe.departement}
            </Card.Text>
          </Card.Body>
        </Card>
      )}

      <Form.Group controlId="monthSelect" className="mb-3">
        <Form.Label>Voir l'historique du mois :</Form.Label>
        <Form.Control
          type="month"
          value={selectedMonth}
          onChange={handleMonthChange}
          style={{ maxWidth: "200px" }}
        />
      </Form.Group>

      <Row className="align-items-center mb-3">
        <Col md={6}>
          <Form.Group controlId="searchInput" className="mb-0">
            <Form.Label>Rechercher par nom :</Form.Label>
            <Form.Control
              type="text"
              placeholder="Tapez un nom"
              value={searchTerm}
              onChange={handleSearchChange}
            />
          </Form.Group>
        </Col>

        <Col md={6} className="text-md-end mt-3 mt-md-0">
          <div>
            <strong>Statistiques pour {selectedMonth} :</strong><br />
            Présents : <span className="text-success">{nbPresents}</span> —{" "}
            Absents : <span className="text-danger">{nbAbsents}</span>
          </div>
        </Col>
      </Row>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Nom</th>
            <th>Poste</th>
            <th>Date & Heure</th>
            <th>Statut</th>
          </tr>
        </thead>
        <tbody>
          {searchedAttendances.map((a, i) => (
            <tr key={i}>
              <td>{a.nom}</td>
              <td>{a.poste}</td>
              <td>{new Date(a.datetime).toLocaleString()}</td>
              <td>{a.present ? "✅" : "❌"}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
