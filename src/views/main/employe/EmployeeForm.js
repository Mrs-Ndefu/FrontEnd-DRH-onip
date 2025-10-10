import React, { useState, useEffect } from 'react';
import {
  Container, Row, Col, Form, Button, Table, Alert, Image, Modal
} from 'react-bootstrap';
import { FaEye, FaEdit, FaTrashAlt } from 'react-icons/fa';
import EmployeeFormModal from './AjoutEmploye';

const EmployeeForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    grade: '',
    department: '',
    email: '',
    phone: '',
    gender: '',
    maritalStatus: '',
    hireDate: '',
    birthDate: '',
    birthProvince: '',
    birthCity: '',
    photo: null,
    document: null,
    dossier: null,
    fingerprint: '',
  });

  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem('employees');
    return saved ? JSON.parse(saved) : [];
  });

  const [editingIndex, setEditingIndex] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [autoSaved, setAutoSaved] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [modalEmployee, setModalEmployee] = useState(null);
  const [sortField, setSortField] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // État pour afficher le formulaire dans une modale
  const [showFormModal, setShowFormModal] = useState(false);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  useEffect(() => {
    localStorage.setItem('employeeFormData', JSON.stringify(formData));
    setAutoSaved(true);
    const timeout = setTimeout(() => setAutoSaved(false), 1500);
    return () => clearTimeout(timeout);
  }, [formData]);

  useEffect(() => {
    const savedForm = localStorage.getItem('employeeFormData');
    if (savedForm) setFormData(JSON.parse(savedForm));
  }, []);

  useEffect(() => {
    localStorage.setItem('employees', JSON.stringify(employees));
  }, [employees]);

  const resetForm = () => {
    setFormData({
      name: '',
      position: '',
      grade: '',
      department: '',
      email: '',
      phone: '',
      gender: '',
      maritalStatus: '',
      hireDate: '',
      birthDate: '',
      birthProvince: '',
      birthCity: '',
      photo: null,
      document: null,
      dossier: null,
      fingerprint: '',
    });
    setEditingIndex(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingIndex !== null) {
      const updated = [...employees];
      updated[editingIndex] = { ...formData };
      setEmployees(updated);
      setEditingIndex(null);
    } else {
      setEmployees([...employees, formData]);
    }

    setSubmitted(true);
    resetForm();
    setShowFormModal(false);
    setTimeout(() => setSubmitted(false), 3000);
    localStorage.removeItem('employeeFormData');
  };

  const handleEdit = (index) => {
    const emp = employees[index];
    setFormData({ ...emp });
    setEditingIndex(index);
    setShowFormModal(true);
  };

  const handleDelete = (index) => {
    if (window.confirm('Confirmer la suppression de cet employé ?')) {
      const updated = employees.filter((_, i) => i !== index);
      setEmployees(updated);
      if (editingIndex === index) resetForm();
    }
  };

  const safeObjectURL = (file) => {
    if (!file) return null;
    if (file instanceof File || file instanceof Blob) {
      return URL.createObjectURL(file);
    }
    return null;
  };

  const getObjectURL = (file) => {
    if (!file) return null;
    if (file instanceof File || file instanceof Blob) {
      return URL.createObjectURL(file);
    }
    if (typeof file === 'string') {
      return file;
    }
    return null;
  };

  const openModal = (emp) => {
    setModalEmployee(emp);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalEmployee(null);
  };

  // Filtrage, tri, pagination
  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedEmployees = filteredEmployees.sort((a, b) => {
    const aVal = a[sortField]?.toLowerCase?.() || '';
    const bVal = b[sortField]?.toLowerCase?.() || '';
    if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  //pagination

  const paginatedEmployees = sortedEmployees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
  //

  return (
    <Container className="mt-4 ">
      <h4 style={{ color: '#38ADF8' }} className="mb-4">🧍Liste employés</h4>

      {submitted && <Alert variant="success">Employé {editingIndex !== null ? 'mis à jour' : 'ajouté'} avec succès !</Alert>}

      <Button variant="primary" className="mb-3" onClick={() => {
        resetForm();
        setShowFormModal(true);
      }}>
        + Ajouter un employé
      </Button>

      <Row className="mb-3 align-items-end">
        <Col md={6}>
          <Form.Group controlId="search">
            <Form.Label>🔍 Rechercher par nom ou email</Form.Label>
            <Form.Control
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Recherche..."
            />
          </Form.Group>
        </Col>

        <Col md={6}>
          <Form.Group controlId="sort">
            <Form.Label>Trier par :</Form.Label>
            <div className="d-flex">
              <Form.Select
                value={sortField}
                onChange={(e) => handleSort(e.target.value)}
              >
                <option value="name">Nom</option>
                <option value="email">Email</option>
                <option value="position">Poste</option>
              </Form.Select>
              <Button
                variant="outline-secondary"
                className="ms-2"
                onClick={() =>
                  setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))
                }
                title={`Trier ${sortOrder === 'asc' ? '⬆️ ascendant' : '⬇️ descendant'}`}
              >
                {sortOrder === 'asc' ? '⬆️' : '⬇️'}
              </Button>
            </div>
          </Form.Group>
        </Col>
      </Row>

      {employees.length === 0 ? (
        <p className="text-muted">Aucun employé enregistré.</p>
      ) : (
        <Table striped bordered hover responsive >
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Photo</th>
              <th>Nom</th>
              <th>Sexe</th>
              <th>Département</th>
              <th>Poste</th>
              <th>Lieu de Naissance</th>
              <th>Naissance</th>
              <th>Téléphone</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedEmployees.map((emp, i) => (
              <tr key={i}>
                <td>{(currentPage - 1) * itemsPerPage + i + 1}</td>
                <td>
                  {emp.photo
                    ? <Image src={safeObjectURL(emp.photo)} thumbnail width={60} height={60} />
                    : '—'}
                </td>
                <td>{emp.name}</td>
                <td>{emp.gender}</td>
                <td>{emp.department || '—'}</td>
                <td>{emp.position}</td>
                <td>{emp.birthProvince || '—'}</td>
                <td>{emp.birthDate || '—'}</td>
                <td>{emp.phone}</td>
                <td>{emp.email}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Button
                      variant="outline-info"
                      size="sm"
                      title="Voir détails"
                      onClick={() => openModal(emp)}
                    >
                      <FaEye />
                    </Button>
                    <Button
                      variant="outline-primary"
                      size="sm"
                      title="Modifier"
                      onClick={() => handleEdit(employees.indexOf(emp))}
                    >
                      <FaEdit />
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      title="Supprimer"
                      onClick={() => handleDelete(employees.indexOf(emp))}
                    >
                      <FaTrashAlt />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

<div className="d-flex justify-content-between align-items-center mt-3">
        <div style={{color:'#38ADF8' }}>
          Affichage de {paginatedEmployees.length} sur {filteredEmployees.length} employés
        </div>
        <div className="d-flex align-items-center">
          <Form.Select
            size="sm"
            value={itemsPerPage}
            onChange={(e) => setItemsPerPage(Number(e.target.value))}
            className="me-3"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={filteredEmployees.length}>Tous</option>
          </Form.Select>

          <Button
            size="sm"
            style={{backgroundColor:'white',border:'none'}}
            variant="secondary"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="me-1"
          >
            ◀️
          </Button>

          <span className="mx-2" style={{fontSize:10}}>{currentPage}/{totalPages}</span>

          <Button
            size="sm"
            variant="secondary" style={{backgroundColor:'white',border:'none'}}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            ▶️
          </Button>
        </div>
      </div>

  {/* Modal détails employé */}
      {/* Modal détails employé */}
      <Modal show={showModal} onHide={closeModal} size="lg" centered>
        <Modal.Header style={{ backgroundColor: '#38ADF8' }}>
          <Modal.Title style={{ color: 'white' }}>Détails de l'employé</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: '70vh', overflowY: 'auto' }}>
          {modalEmployee && (
            <>
              <Row className="mb-3">
                <Col md={4}>
                  {modalEmployee.photo ? (
                    <Image
                      src={getObjectURL(modalEmployee.photo)}
                      thumbnail
                      fluid
                      alt="Photo employé"
                      style={{ maxHeight: 200, objectFit: 'cover' }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '100%',
                        height: 200,
                        backgroundColor: '#e9ecef',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        color: '#6c757d',
                      }}
                    >
                      Pas de photo
                    </div>
                  )}
                </Col>
                <Col md={8}>
                  <p><strong>Nom complet :</strong> {modalEmployee.name}</p>
                  <p><strong>Département :</strong> {modalEmployee.department || '—'}</p>
                  <p><strong>Poste :</strong> {modalEmployee.position}</p>
                  <p><strong>Grade :</strong> {modalEmployee.grade}</p>
                  <p><strong>Email :</strong> {modalEmployee.email}</p>
                  <p><strong>Téléphone :</strong> {modalEmployee.phone}</p>
                  <p><strong>Date de naissance :</strong> {modalEmployee.birthDate || '—'}</p>
                  <p><strong>Province de naissance :</strong> {modalEmployee.birthProvince || '—'}</p>
                  <p><strong>Ville de naissance :</strong> {modalEmployee.birthCity || '—'}</p>
                  <p><strong>Sexe :</strong> {modalEmployee.gender}</p>
                  <p><strong>État civil :</strong> {modalEmployee.maritalStatus}</p>
                  <p><strong>Date d'engagement :</strong> {modalEmployee.hireDate || '—'}</p>
                </Col>
              </Row>

              <hr />

              <p>
                <strong>Document scanné :</strong>{' '}
                {modalEmployee.document ? (
                  <a
                    href={getObjectURL(modalEmployee.document)}
                    target="_blank"
                    rel="noreferrer"
                    download={modalEmployee.document?.name || undefined}
                  >
                    {modalEmployee.document?.name || 'Voir document'}
                  </a>
                ) : '—'}
              </p>

              <p>
                <strong>Dossier complet (PDF) :</strong>{' '}
                {modalEmployee.dossier ? (
                  <a
                    href={getObjectURL(modalEmployee.dossier)}
                    target="_blank"
                    rel="noreferrer"
                    download={modalEmployee.dossier?.name || undefined}
                  >
                    {modalEmployee.dossier?.name || 'Voir dossier'}
                  </a>
                ) : '—'}
              </p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeModal}>Fermer</Button>
        </Modal.Footer>
      </Modal>



      {/* Modal formulaire employé */}
      <EmployeeFormModal
        show={showFormModal}
        onHide={() => setShowFormModal(false)}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        editingIndex={editingIndex}
        resetForm={resetForm}
      />
    </Container>
  );


}

export default EmployeeForm;
