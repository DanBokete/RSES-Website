// src/components/Contact.jsx
import React, { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import WorkInProgress from "../components/WorkInProgress";


function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Message submitted.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <Container className="mt-5" style={{ maxWidth: "600px" }}>
      <WorkInProgress />
      <h1>Contact Us</h1>
      <Form onSubmit={handleSubmit} className="mt-4">
        <Form.Group controlId="name" className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control name="name" value={formData.name} onChange={handleChange} required />
        </Form.Group>

        <Form.Group controlId="email" className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control name="email" type="email" value={formData.email} onChange={handleChange} required />
        </Form.Group>

        <Form.Group controlId="message" className="mb-3">
          <Form.Label>Message</Form.Label>
          <Form.Control name="message" as="textarea" rows={4} value={formData.message} onChange={handleChange} required />
        </Form.Group>

        <Button variant="primary" type="submit">Send</Button>
      </Form>
    </Container>
  );
}

export default Contact;
