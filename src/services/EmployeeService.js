// src/services/EmployeeService.js
/*import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000/api/employees'; // Mets ici l'URL de ton API Laravel

const EmployeeService = {
  getAll: () => axios.get(API_BASE),
  create: (data) => axios.post(API_BASE, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id, data) => axios.post(`${API_BASE}/${id}?_method=PUT`, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (id) => axios.delete(`${API_BASE}/${id}`)
};
export default EmployeeService; */

// src/services/EmployeeService.js

class EmployeeService {
  // Récupère tous les employés depuis localStorage
  static getAll() {
    const employees = localStorage.getItem('employees');
    return Promise.resolve({
      data: employees ? JSON.parse(employees) : []
    });
  }

  // Crée un nouvel employé et l’ajoute à localStorage
  static create(employee) {
    return this.getAll().then(res => {
      const employees = res.data;
      const newEmployee = {
        id: Date.now(), // Génère un ID unique
        ...Object.fromEntries(employee.entries()) // Transforme FormData en objet
      };
      employees.push(newEmployee);
      localStorage.setItem('employees', JSON.stringify(employees));
      return Promise.resolve({ data: newEmployee });
    });
  }

  // Supprime un employé par ID
  static delete(id) {
    return this.getAll().then(res => {
      const employees = res.data.filter(emp => emp.id !== id);
      localStorage.setItem('employees', JSON.stringify(employees));
      return Promise.resolve({ data: true });
    });
  }

  // Met à jour un employé
  static update(id, updatedData) {
    return this.getAll().then(res => {
      const employees = res.data.map(emp =>
        emp.id === id ? { ...emp, ...updatedData } : emp
      );
      localStorage.setItem('employees', JSON.stringify(employees));
      return Promise.resolve({ data: true });
    });
  }
}

export default EmployeeService;

