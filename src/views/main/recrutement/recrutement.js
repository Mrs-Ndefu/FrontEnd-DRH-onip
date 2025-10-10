// Recrutement.js
import React, { useState } from 'react';
import { Container, Row, Col, Button, Table, Modal, Form } from 'react-bootstrap';
import { saveAs } from 'file-saver';

const Recrutement = () => {
  const [recrutements, setRecrutements] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    poste: '',
    cv: null,
    dateEntretien: ''
  });

  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: '', direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({ ...formData, [name]: files ? files[0] : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setRecrutements([...recrutements, formData]);
    setShowModal(false);
    setFormData({ nom: '', prenom: '', email: '', telephone: '', poste: '', cv: null, dateEntretien: '' });
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const sortedRecrutements = [...recrutements].sort((a, b) => {
    if (!sortConfig.key) return 0;
    let valA = a[sortConfig.key] || '';
    let valB = b[sortConfig.key] || '';
    if (sortConfig.key === 'dateEntretien') {
      valA = new Date(valA); valB = new Date(valB);
    } else {
      valA = valA.toString().toLowerCase();
      valB = valB.toString().toLowerCase();
    }
    if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
    if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const filteredRecrutements = sortedRecrutements.filter(r =>
    r.nom.toLowerCase().includes(search.toLowerCase()) ||
    r.prenom.toLowerCase().includes(search.toLowerCase()) ||
    r.poste.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredRecrutements.length / itemsPerPage);
  const paginatedRecrutements = filteredRecrutements.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleDownload = (cv) => {
    if (cv) saveAs(cv, cv.name);
  };

  return (
    <Container className="mt-4">
      <Row className="mb-3">
        <h4 style={{ color: '#38ADF8' }}>Recrutement </h4>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}>Nouveau Recrutement</Button>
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
            <th>Email</th>
            <th>Téléphone</th>
            <th onClick={() => handleSort('poste')} style={{ cursor: 'pointer' }}>Poste</th>
            <th onClick={() => handleSort('dateEntretien')} style={{ cursor: 'pointer' }}>Date Entretien</th>
            <th>CV</th>
          </tr>
        </thead>
        <tbody>
          {paginatedRecrutements.length === 0 ? (
            <tr><td colSpan="8" className="text-center">Aucun recrutement</td></tr>
          ) : (
            paginatedRecrutements.map((r, index) => (
              <tr key={index}>
                <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                <td>{r.nom}</td>
                <td>{r.prenom}</td>
                <td>{r.email}</td>
                <td>{r.telephone}</td>
                <td>{r.poste}</td>
                <td>{r.dateEntretien}</td>
                <td>
                  {r.cv ? (
                    <Button size="sm" variant="info" onClick={() => handleDownload(r.cv)}>Télécharger</Button>
                  ) : ''}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {/* Pagination */}
      <div className="d-flex justify-content-center mb-3">
        <Button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)} className="me-2">Précédent</Button>
        <span className="align-self-center">Page {currentPage} / {totalPages || 1}</span>
        <Button disabled={currentPage === totalPages || totalPages === 0} onClick={() => setCurrentPage(currentPage + 1)} className="ms-2">Suivant</Button>
      </div>

      {/* Modal Formulaire */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton><Modal.Title>Nouveau Recrutement</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            {['nom','prenom','email','telephone','poste'].map(field => (
              <Form.Group className="mb-2" key={field}>
                <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
                <Form.Control
                  type={field==='email'?'email':'text'}
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            ))}
            <Form.Group className="mb-2">
              <Form.Label>Date Entretien</Form.Label>
              <Form.Control
                type="date"
                name="dateEntretien"
                value={formData.dateEntretien}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>CV</Form.Label>
              <Form.Control type="file" name="cv" onChange={handleChange} accept=".pdf,.doc,.docx"/>
            </Form.Group>
            <Button variant="success" type="submit">Enregistrer</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Recrutement;
