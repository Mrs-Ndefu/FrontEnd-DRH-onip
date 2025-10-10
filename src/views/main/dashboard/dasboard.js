// Dashboard.js
import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Legend
} from 'recharts';

const Dashboard = ({
  recrues = [],
  paies = [],
  evaluations = [],
  conges = [],
  formations = []
}) => {

  const safeRecrues = Array.isArray(recrues) ? recrues : [];
  const safePaies = Array.isArray(paies) ? paies : [];
  const safeEvaluations = Array.isArray(evaluations) ? evaluations : [];
  const safeConges = Array.isArray(conges) ? conges : [];
  const safeFormations = Array.isArray(formations) ? formations : [];

  const stats = {
    employes: safeRecrues.length,
    recrutements: safeRecrues.filter(r => r?.dateRecrutement && new Date(r.dateRecrutement).getMonth() === new Date().getMonth()).length,
    conges: safeConges.filter(c => c?.statut === 'Validé').length,
    paieMoyenne: safePaies.length ? Math.round(safePaies.reduce((sum,p) => sum + parseFloat(p.salaireNet || 0), 0)/safePaies.length) : 0,
    evaluations: safeEvaluations.length,
    formations: safeFormations.length
  };

  const dataConges = [
    { name: 'Annuel', value: safeConges.filter(c => c?.typeConge==='Annuel').length },
    { name: 'Maladie', value: safeConges.filter(c => c?.typeConge==='Maladie').length },
    { name: 'Maternité', value: safeConges.filter(c => c?.typeConge==='Maternité').length }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

  return (
    <Container fluid className="mt-4">
      <h3>Tableau de bord RH</h3>

      <Row className="mt-3">
        <Col md={2}><Card className="text-center p-3"><h5>{stats.employes}</h5><p>Employés</p></Card></Col>
        <Col md={2}><Card className="text-center p-3"><h5>{stats.recrutements}</h5><p>Recrutements</p></Card></Col>
        <Col md={2}><Card className="text-center p-3"><h5>{stats.conges}</h5><p>Congés Validés</p></Card></Col>
       
        <Col md={2}><Card className="text-center p-3"><h5>{stats.evaluations}</h5><p>Évaluations</p></Card></Col>
        <Col md={2}><Card className="text-center p-3"><h5>{stats.formations}</h5><p>Formations</p></Card></Col>
      </Row>

      <Row className="mt-4">
        <Col md={6}>
          <h6>Répartition des congés</h6>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={dataConges}
                dataKey="value"
                nameKey="name"
                outerRadius={80}
                fill="#8884d8"
                label
              >
                {dataConges.map((entry,index) => <Cell key={index} fill={COLORS[index%COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Col>
        <Col md={6}>
          <h6>Répartition des congés</h6>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={dataConges}
                dataKey="value"
                nameKey="name"
                outerRadius={80}
                fill="#8884d8"
                label
              >
                {dataConges.map((entry,index) => <Cell key={index} fill={COLORS[index%COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Col>

      </Row>
    </Container>
  );
};

export default Dashboard;
