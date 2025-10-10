// Formation.js
import React, { useState } from 'react';
import { Container, Row, Col, Button, Table, Modal, Form } from 'react-bootstrap';

const Formation = () => {
  const [formations, setFormations] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    titre: '',
    type: '',
    duree: '',
    debouches: '',
    publicCible: '',
    dateDebut: '',
    dateFin: ''
  });

  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: '', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormations([...formations, formData]);
    setShowModal(false);
    setFormData({ titre:'', type:'', duree:'', debouches:'', publicCible:'', dateDebut:'', dateFin:'' });
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const sortedFormations = [...formations].sort((a, b) => {
    if (!sortConfig.key) return 0;
    let valA = a[sortConfig.key] || '';
    let valB = b[sortConfig.key] || '';
    if (['dateDebut','dateFin'].includes(sortConfig.key)) {
      valA = new Date(valA); valB = new Date(valB);
    } else {
      valA = valA.toString().toLowerCase();
      valB = valB.toString().toLowerCase();
    }
    if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
    if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const filteredFormations = sortedFormations.filter(f =>
    f.titre.toLowerCase().includes(search.toLowerCase()) ||
    f.type.toLowerCase().includes(search.toLowerCase()) ||
    f.publicCible.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredFormations.length / itemsPerPage);
  const paginatedFormations = filteredFormations.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <Container className="mt-4">
      <Row className="mb-3">
        <Col><h3>Formation</h3></Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}>Nouvelle Formation</Button>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={4}>
          <Form.Control
            type="text"
            placeholder="Rechercher titre, type "
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
      </Row>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th onClick={() => handleSort('titre')} style={{ cursor: 'pointer' }}>Titre</th>
            <th onClick={() => handleSort('type')} style={{ cursor: 'pointer' }}>Type</th>
            <th>Duree</th>
            <th>Débouchés / Métiers</th>
            <th>Public Cible</th>
            <th onClick={() => handleSort('dateDebut')} style={{ cursor: 'pointer' }}>Date Début</th>
            <th onClick={() => handleSort('dateFin')} style={{ cursor: 'pointer' }}>Date Fin</th>
          </tr>
        </thead>
        <tbody>
          {paginatedFormations.length === 0 ? (
            <tr><td colSpan="8" className="text-center">Aucune formation</td></tr>
          ) : (
            paginatedFormations.map((f, index) => (
              <tr key={index}>
                <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                <td>{f.titre}</td>
                <td>{f.type}</td>
                <td>{f.duree}</td>
                <td>{f.debouches}</td>
                <td>{f.publicCible}</td>
                <td>{f.dateDebut}</td>
                <td>{f.dateFin}</td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      <div className="d-flex justify-content-center mb-3">
        <Button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)} className="me-2">Précédent</Button>
        <span className="align-self-center">Page {currentPage} / {totalPages || 1}</span>
        <Button disabled={currentPage === totalPages || totalPages === 0} onClick={() => setCurrentPage(currentPage + 1)} className="ms-2">Suivant</Button>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton><Modal.Title>Nouvelle Formation</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            {['titre','type','duree','debouches','publicCible'].map(field => (
              <Form.Group className="mb-2" key={field}>
                <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
                <Form.Control
                  type="text"
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            ))}
            <Form.Group className="mb-2">
              <Form.Label>Date Début</Form.Label>
              <Form.Control type="date" name="dateDebut" value={formData.dateDebut} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Date Fin</Form.Label>
              <Form.Control type="date" name="dateFin" value={formData.dateFin} onChange={handleChange} required />
            </Form.Group>
            <Button variant="success" type="submit">Enregistrer</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Formation;
