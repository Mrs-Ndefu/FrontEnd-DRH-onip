// Conges.js
import React, { useState } from 'react';
import { Container, Row, Col, Button, Table, Modal, Form } from 'react-bootstrap';

const Conges = () => {
  const [conges, setConges] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    poste: '',
    typeConge: '',
    dateDebut: '',
    dateFin: '',
    statut: 'En attente'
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
    setConges([...conges, formData]);
    setShowModal(false);
    setFormData({ nom:'', prenom:'', poste:'', typeConge:'', dateDebut:'', dateFin:'', statut:'En attente' });
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const sortedConges = [...conges].sort((a, b) => {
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

  const filteredConges = sortedConges.filter(r =>
    r.nom.toLowerCase().includes(search.toLowerCase()) ||
    r.prenom.toLowerCase().includes(search.toLowerCase()) ||
    r.poste.toLowerCase().includes(search.toLowerCase()) ||
    r.typeConge.toLowerCase().includes(search.toLowerCase()) ||
    r.statut.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredConges.length / itemsPerPage);
  const paginatedConges = filteredConges.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <Container className="mt-4">
      <Row className="mb-3 text">
        <Col style={{color:'#38ADF8'}}><h4>Congés</h4></Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => setShowModal(true)}>Ajout Congé</Button>
        </Col>
      </Row>

      <Row className="mb-3 text">
        <Col md={4}>
          <Form.Control
            type="text"
            placeholder="Rechercher nom, prénom, poste, type ou statut"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Col>
      </Row>

      <Table striped bordered hover className='texte'>
        <thead>
          <tr>
            <th>#</th>
            <th onClick={() => handleSort('nom')} style={{ cursor: 'pointer' }}>Nom</th>
            <th onClick={() => handleSort('prenom')} style={{ cursor: 'pointer' }}>Prénom</th>
            <th onClick={() => handleSort('poste')} style={{ cursor: 'pointer' }}>Poste</th>
            <th>Type de congé</th>
            <th onClick={() => handleSort('dateDebut')} style={{ cursor: 'pointer' }}>Date Début</th>
            <th onClick={() => handleSort('dateFin')} style={{ cursor: 'pointer' }}>Date Fin</th>
            <th>Statut</th>
          </tr>
        </thead>
        <tbody>
          {paginatedConges.length === 0 ? (
            <tr><td colSpan="8" className="text-center">Aucun congé</td></tr>
          ) : (
            paginatedConges.map((r, index) => (
              <tr key={index}>
                <td>{(currentPage - 1) * itemsPerPage + index + 1}</td>
                <td>{r.nom}</td>
                <td>{r.prenom}</td>
                <td>{r.poste}</td>
                <td>{r.typeConge}</td>
                <td>{r.dateDebut}</td>
                <td>{r.dateFin}</td>
                <td>{r.statut}</td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      <div className="d-flex justify-content-center mb-3 text">
        <Button disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)} className="me-2">Précédent</Button>
        <span className="align-self-center">Page {currentPage} / {totalPages || 1}</span>
        <Button disabled={currentPage === totalPages || totalPages === 0} onClick={() => setCurrentPage(currentPage + 1)} className="ms-2">Suivant</Button>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton><Modal.Title>Nouveau Congé</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit} >
            {['nom','prenom','poste','typeConge'].map(field => (
              <Form.Group className="mb-2" key={field}>
                <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
                <Form.Control className=''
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
              <Form.Control
                type="date"
                name="dateDebut"
                value={formData.dateDebut}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Date Fin</Form.Label>
              <Form.Control
                type="date"
                name="dateFin"
                value={formData.dateFin}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Statut</Form.Label>
              <Form.Select name="statut" value={formData.statut} onChange={handleChange}>
                <option>En attente</option>
                <option>Validé</option>
                <option>Refusé</option>
              </Form.Select>
            </Form.Group>
            <Button variant="success" type="submit">Enregistrer</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default Conges;
