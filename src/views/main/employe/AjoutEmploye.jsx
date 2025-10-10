import React from "react";
import { Modal, Button, Row, Col, Form, Image } from "react-bootstrap";

const EmployeeFormModal = ({
  show,
  onHide,
  formData,
  setFormData,
  onSubmit,
  editingIndex,
  resetForm,
}) => {
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files && files.length > 0) {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const safeObjectURL = (file) => {
    if (!file) return null;
    if (file instanceof File || file instanceof Blob) {
      return URL.createObjectURL(file);
    }
    return null;
  };

  return (
    <Modal show={show} onHide={onHide} size="lg" backdrop="static" centered>
      <Modal.Header closeButton style={{ backgroundColor: "#38ADF8" }}>
        <Modal.Title style={{ color: "white", fontSize: "bold" }}>
          {editingIndex !== null
            ? "🧍Modifier un employé"
            : "🧍Ajouter un employé"}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={onSubmit} encType="multipart/form-data">
          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Nom complet</Form.Label>
                <Form.Controll
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Département</Form.Label>
                <Form.Control
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Poste</Form.Label>
                <Form.Control
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Grade</Form.Label>
                <Form.Control
                  type="text"
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Téléphone</Form.Label>
                <Form.Control
                  type="tel"
                  name="phone"
                  placeholder="+243 999 999 999"
                  value={formData.phone}
                  onChange={(e) => {
                    const input = e.target.value;
                    // Autoriser uniquement les chiffres et un + au début
                    if (/^(\+)?[0-9]*$/.test(input)) {
                      setFormData((prev) => ({ ...prev, phone: input }));
                    }
                  }}
                  pattern="^(\+)?[0-9]{6,15}$"
                  title="Le numéro doit contenir uniquement des chiffres, éventuellement précédés d’un +"
                  required
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Lieu de naissance</Form.Label>
                <Form.Control
                  type="text"
                  name="birthProvince"
                  value={formData.birthProvince}
                  onChange={handleChange}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Date de naissance</Form.Label>
                <Form.Control
                  type="date"
                  name="birthDate"
                  value={formData.birthDate}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Group className="mb-3">
                  <Form.Label>Sexe</Form.Label>
                  <Form.Select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- Sélectionner --</option>
                    <option value="Homme">Homme</option>
                    <option value="Femme">Femme</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>État civil</Form.Label>
                  <Form.Select
                    name="maritalStatus"
                    value={formData.maritalStatus}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- Sélectionner --</option>
                    <option value="Célibataire">Célibataire</option>
                    <option value="Marié(e)">Marié(e)</option>
                    <option value="Divorcé(e)">Divorcé(e)</option>
                    <option value="Veuf(ve)">Veuf(ve)</option>
                  </Form.Select>
                </Form.Group>
                <Form.Label>Province d'origine</Form.Label>
                <Form.Control
                  type="text"
                  name="birthCity"
                  value={formData.birthCity}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Date d’engagement</Form.Label>
                <Form.Control
                  type="date"
                  name="hireDate"
                  value={formData.hireDate}
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Photo</Form.Label>
                <Form.Control
                  type="file"
                  name="photo"
                  accept="image/*"
                  onChange={handleChange}
                />
                {formData.photo && typeof formData.photo !== "string" && (
                  <Image
                    src={safeObjectURL(formData.photo)}
                    thumbnail
                    width={100}
                    className="mt-2"
                  />
                )}
              </Form.Group>

             <Form.Group className="mb-3">
                <Form.Label>Document scanné</Form.Label>
                <Form.Control
                  type="file"
                  name="document"
                  accept=".pdf,.jpg,.png"
                  onChange={handleChange}
                />
                {formData.document && typeof formData.document !== "string" && (
                  <p className="mt-1">
                    Fichier sélectionné : {formData.document.name}
                  </p>
                )}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Dossier complet (PDF)</Form.Label>
                <Form.Control
                  type="file"
                  name="dossier"
                  accept="application/pdf"
                  onChange={handleChange}
                />
                {formData.dossier && typeof formData.dossier !== "string" && (
                  <p className="mt-1">
                    Fichier sélectionné : {formData.dossier.name}
                  </p>
                )}
              </Form.Group>
            </Col>
          </Row>

          <Button variant="primary" type="submit" className="me-2">
            {editingIndex !== null ? "Mettre à jour" : "Enregistrer"}
          </Button>
          {editingIndex !== null && (
            <Button variant="secondary" onClick={resetForm}>
              Annuler
            </Button>
          )}
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default EmployeeFormModal;
