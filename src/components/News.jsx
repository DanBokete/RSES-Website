import React from "react";
import { Card, Container, Row, Col } from "react-bootstrap";
import WorkInProgress from "../components/WorkInProgress";


function Events() {
  return (
    <Container className="mt-5" fluid>
      
      <h1>News</h1>
      <WorkInProgress/>
      <Row className="mt-4">
        <Col md={5}>
          <Card>
            <Card.Body>
              <Card.Title>Leadership Workshop</Card.Title>
              <Card.Text>Learn leadership skills from alumni.</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={5}>
          <Card>
            <Card.Body>
              <Card.Title>Innovation Fair</Card.Title>
              <Card.Text>Showcase your tech and ideas.</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Events;
