// Paie.js
import React, { useState } from 'react';
import { Container, Row, Col, Button, Table, Modal, Form } from 'react-bootstrap';
import { saveAs } from 'file-saver';

const Paie = () => {
  const [paies, setPaies] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    poste: '',
    salaireBrut: '',
    primes: '',
    salaireNet: '',
    datePaiement: '',
    bulletin: null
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
    setPaies([...paies, formData]);
    setShowModal(false);
    setFormData({
      nom: '',
      prenom: '',
      poste: '',
      salaireBrut: '',
      primes: '',
      salaireNet: '',
      datePaiement: '',
      bulletin: null
    });
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const sortedPaies = [...paies].sort((a, b) => {
    if (!sortConfig.key) return 0;
    let valA = a[sortConfig.key] || '';
    let valB = b[sortConfig.key] || '';
    if (sortConfig.key === 'datePaiement') {
      valA = new Date(valA); valB = new Date(valB);
    } else if (['salaireBrut','primes','salaireNet'].includes(sortConfig.key)) {
      valA = parseFloat(valA) || 0;
      valB = parseFloat(valB) || 0;
    } else {
      valA = valA.toString().toLowerCase();
      valB = valB.toString().toLowerCase();
    }
    if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
    if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const filteredPaies = sortedPaies.filter(r =>
    r.nom.toLowerCase().includes(search.toLowerCase()) ||
    r.prenom.toLowerCase().includes(search.toLowerCase()) ||
    r.poste.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredPaies.length / itemsPerPage);
  const paginatedPaies = filteredPaies.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleDownload = (bulletin) => {
    if (bulletin) saveAs(bulletin, bulletin.name);
  };

  return (
    <Container className="mt-4">
      <Row className="mb-3">
        <Col><h3>Rémunération</h3></Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}>+ Paie</Button>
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
            <th onClick={() => handleSort('salaireBrut')} style={{ cursor: 'pointer' }}>Salaire de base</th>
            <th onClick={() => handleSort('primes')} style={{ cursor: 'pointer' }}>Primes</th>
            <th onClick={() => handleSort('datePaiement')} style={{ cursor: 'pointer' }}>Date Paiement</th>
            <th>Bulletin</th>
          </tr>
        </thead>
        <tbody>
          {paginatedPaies.length === 0 ? (
            <tr><td colSpan="9" className="text-center">Aucune paie enregistrée</td></tr>
          ) : (
            paginatedPaies.map((r, index) => (
              <tr key={index}>
                <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                <td>{r.nom}</td>
                <td>{r.prenom}</td>
                <td>{r.poste}</td>
                <td>{r.salaireBrut}</td>
                <td>{r.primes}</td>
                <td>{r.salaireNet}</td>
                <td>
                  {r.bulletin ? (
                    <Button size="sm" variant="info" onClick={() => handleDownload(r.bulletin)}>Télécharger</Button>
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
        <Modal.Header closeButton><Modal.Title>Nouvelle Paie</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            {['nom','prenom','poste','salaireBrut','primes','salaireNet'].map(field => (
              <Form.Group className="mb-2" key={field}>
                <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
                <Form.Control
                  type={['salaireBrut','primes','salaireNet'].includes(field)?'number':'text'}
                  name={field}
                  value={formData[field]}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            ))}
            <Form.Group className="mb-2">
              <Form.Label>Date Paiement</Form.Label>
              <Form.Control
                type="date"
                name="datePaiement"
                value={formData.datePaiement}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Bulletin</Form.Label>
              <Form.Control type="file" name="bulletin" onChange={handleChange} accept=".pdf,.doc,.docx"/>
            </Form.Group>
            <Button variant="success" type="submit">Enregistrer</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Paie;
