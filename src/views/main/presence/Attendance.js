import React, { useEffect, useState } from 'react';
import {
  Form, Button, Container, Row, Col, Alert, Table, Card,
} from 'react-bootstrap';

const Attendance = () => {

  const today = new Date().toISOString().split('T')[0];
  const limitTime = '09:30'; // Heure limite fixée


const isAfterLimit = (current, limit) => {
  if (!current || !limit) return false;
  const [h1, m1] = current.split(':').map(Number);
  const [h2, m2] = limit.split(':').map(Number);
  return h1 > h2 || (h1 === h2 && m1 > m2);
};



 const getCurrentTime = () => {
  const now = new Date();
  return now.toTimeString().slice(0, 5); // format "HH:MM"
};


const [formData, setFormData] = useState({
  name: '',
  date: today,
  time: getCurrentTime(),
  status: '',
  remarks: '',
});

  const [attendanceList, setAttendanceList] = useState([
""]);
const [filterDate, setFilterDate] = useState('');


  const [submitted, setSubmitted] = useState(false);
  const [filterStatus, setFilterStatus] = useState('');


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

const adjustedFormData = {
  ...formData,
  status: isAfterLimit(formData.time, limitTime) ? 'Absent' : formData.status,
};

  const handleSubmit = (e) => {
    e.preventDefault();
    setAttendanceList(prev => [...prev, adjustedFormData]);

    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormData({ name: '', date: today, status: '', remarks: '' });

  };



const filteredList = attendanceList.filter(entry =>
  (filterStatus ? entry.status === filterStatus : true) &&
  (filterDate ? entry.date === filterDate : true)
);



  useEffect(() => {
  setAttendanceList([
     {
    name: 'Alice Dupont',
    date: '2025-06-12',
    status: 'Présent',
    remarks: 'À l’heure',
  },
  {
    name: 'Jean Martin',
    date: '2025-06-12',
    status: 'Absent',
    remarks: 'Malade',
  },
  {
    name: 'Claire Bernard',
    date: '2025-06-12',
    status: 'Retard',
    remarks: 'Arrivée à 9h30',
  },
  {
      name: 'Alice claire',
      date: today,
      time: '08:45',
      status: 'Présent',
      remarks: 'À l’heure',
    },
    {
      name: 'Jean mazarine',
      date: today,
      time: '09:30',
      status: 'Absent',
      remarks: 'En retard',
    },
  ]);
}, []);

  return (
    <Container className="mt-4">
      <h3 className="mb-4" style={{color:'#38ADF8', }}>📝 Gestion des Présences</h3>
      {submitted && <Alert variant="success">Présence enregistrée avec succès !</Alert>}

      <Card className="mb-4 shadow-sm">
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group controlId="formName" className="mb-3">
                  <Form.Label>Nom de l'employé</Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Entrez le nom"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
          

<Row>
  <Col md={6}>
    <Form.Group controlId="formDate" className="mb-3">
      <Form.Label>Date</Form.Label>
      <Form.Control
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
        required
      />
    </Form.Group>
  </Col>
  <Col md={6}>
    <Form.Group controlId="formTime" className="mb-3">
      <Form.Label>Heure </Form.Label>
     
      <Form.Control
  type="time"
  name="time"
  value={formData.time}
  onChange={handleChange}
  required
/>

    </Form.Group>
  </Col>
</Row>


            </Row>

            <Row>
              <Col md={6}>
                <Form.Group controlId="formStatus" className="mb-3">
                  <Form.Label>Statut</Form.Label>
                  <Form.Select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- Sélectionner --</option>
                    <option value="Présent">Présent</option>
                    <option value="Absent">Absent</option>
                    <option value="Retard">Retard</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formRemarks" className="mb-3">
                  <Form.Label>Remarques</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={2}
                    name="remarks"
                    value={formData.remarks}
                    onChange={handleChange}
                  />
                </Form.Group>
              </Col>
            </Row>

            <Button variant="btn" type="submit">Enregistrer</Button>
          </Form>
        </Card.Body>
      </Card>


<Form.Group controlId="filterStatus" className="mb-3">
  <Form.Label>🎯 Filtrer par statut</Form.Label>
  <Form.Select
    value={filterStatus}
    onChange={(e) => setFilterStatus(e.target.value)}
  >
    <option value="">-- Tous les statuts --</option>
    <option value="Présent">Présent</option>
    <option value="Absent">Absent</option>
    <option value="Retard">Retard</option>
  </Form.Select>
</Form.Group>




      <h4 className="mb-3" style={{color:'#38ADF8', }}>📊 Liste des présences</h4>


{filteredList.length > 0 ? (
  <Table striped bordered hover responsive className="attendance-table shadow-sm">
    <thead className="table-dark">
      <tr>
        <th>#</th>
        <th>Nom</th>
        <th>Date</th>
        <th>Statut</th>
        <th>Remarques</th>
      </tr>
    </thead>
    <tbody>
      {filteredList.map((entry, index) => (
        <tr key={index}>
          <td>{index + 1}</td>
          <td>{entry.name}</td>
          <td>{entry.date}</td>
          <td>
            <span className={`badge bg-${getStatusColor(entry.status)}`}>
              {entry.status}
            </span>
          </td>
          <td>{entry.remarks}</td>
        </tr>
      ))}
    </tbody>
  </Table>
) : (
  <p>Aucune présence pour cette date.</p>
)}

    </Container>
  );
};

// Utilitaire pour définir la couleur du badge selon le statut
const getStatusColor = (status) => {
  switch (status) {
    case 'Présent': return 'success';
    case 'Absent': return 'danger';
    case 'Retard': return 'warning';
    default: return 'secondary';
  }
};

export default Attendance;
