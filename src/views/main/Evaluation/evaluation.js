// Evaluation.js
import React, { useState } from 'react';
import { Container, Row, Col, Button, Table, Modal, Form } from 'react-bootstrap';

const Evaluation = () => {
  const [evaluations, setEvaluations] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    poste: '',
    objectifs: '',
    noteGlobale: '',
    commentaires: '',
    dateEvaluation: ''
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
    setEvaluations([...evaluations, formData]);
    setShowModal(false);
    setFormData({ nom:'', prenom:'', poste:'', objectifs:'', noteGlobale:'', commentaires:'', dateEvaluation:'' });
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const sortedEvaluations = [...evaluations].sort((a, b) => {
    if (!sortConfig.key) return 0;
    let valA = a[sortConfig.key] || '';
    let valB = b[sortConfig.key] || '';
    if (sortConfig.key === 'dateEvaluation') {
      valA = new Date(valA); valB = new Date(valB);
    } else if (sortConfig.key === 'noteGlobale') {
      valA = parseFloat(valA) || 0; valB = parseFloat(valB) || 0;
    } else {
      valA = valA.toString().toLowerCase();
      valB = valB.toString().toLowerCase();
    }
    if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
    if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const filteredEvaluations = sortedEvaluations.filter(r =>
    r.nom.toLowerCase().includes(search.toLowerCase()) ||
    r.prenom.toLowerCase().includes(search.toLowerCase()) ||
    r.poste.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredEvaluations.length / itemsPerPage);
  const paginatedEvaluations = filteredEvaluations.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <Container className="mt-4">
      <Row className="mb-3">
        <Col><h3>Évaluation </h3></Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}>Nouvelle Évaluation</Button>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col md={4}>
          <Form.Control
            type="text"
            placeholder="Rechercher nom, prénom ou poste"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
      </Row>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th onClick={() => handleSort('nom')} style={{ cursor: 'pointer' }}>Nom</th>
            <th onClick={() => handleSort('prenom')} style={{ cursor: 'pointer' }}>Prénom</th>
            <th onClick={() => handleSort('poste')} style={{ cursor: 'pointer' }}>Poste</th>
            <th>Objectifs</th>
            <th onClick={() => handleSort('noteGlobale')} style={{ cursor: 'pointer' }}>Note Globale</th>
            <th>Commentaires</th>
            <th onClick={() => handleSort('dateEvaluation')} style={{ cursor: 'pointer' }}>Date Évaluation</th>
          </tr>
        </thead>
        <tbody>
          {paginatedEvaluations.length === 0 ? (
            <tr><td colSpan="8" className="text-center">Aucune évaluation</td></tr>
          ) : (
            paginatedEvaluations.map((r, index) => (
              <tr key={index}>
                <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                <td>{r.nom}</td>
                <td>{r.prenom}</td>
                <td>{r.poste}</td>
                <td>{r.objectifs}</td>
                <td>{r.noteGlobale}</td>
                <td>{r.commentaires}</td>
                <td>{r.dateEvaluation}</td>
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
        <Modal.Header closeButton><Modal.Title>Nouvelle Évaluation</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            {['nom','prenom','poste','objectifs','noteGlobale','commentaires'].map(field => (
              <Form.Group className="mb-2" key={field}>
                <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
                <Form.Control
                  type={field==='noteGlobale'?'number':'text'}
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            ))}
            <Form.Group className="mb-2">
              <Form.Label>Date Évaluation</Form.Label>
              <Form.Control
                type="date"
                name="dateEvaluation"
                value={formData.dateEvaluation}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Button variant="success" type="submit">Enregistrer</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Evaluation;
