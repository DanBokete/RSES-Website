import React from "react";
import {
  Card,
  Container,
  Row,
  Col,
  Button,
  Accordion,
  Image
} from "react-bootstrap";
import Gallery from "./Gallery";
import FAQSection from "./FAQ";
import SponsorsCarousel from "../components/SponsorsSection";


function Home() {
  return (
    <Container fluid className="bg-white text-black p-0">
      {/* Gallery Carousel */}
      <Gallery />
      {/* Hero Section */}
      <Row className="bg-dark-blue text-white text-center py-5">
        <Col>
        <Image
            src="/logo_res.png"
            fluid
            rounded
            style={{ maxHeight: "250px" }}
            alt="UCC REP Logo"
            className=""
          />
          <h1 className="text-orange px-1 mb-5 mt-5">Igniting Curiosity, Fueling Innovation</h1>
          <p>Welcome to <b>University College Cork, Rocket and Space Exploration Society</b>!</p>
          <Button
            variant="light"
            className="mt-3 bg-orange text-white"
            href="https://candsportal.ucc.ie/"
          >Become Member</Button>
        </Col>
      </Row>
      {/* Sponsors Carousel */}
      <SponsorsCarousel />

      {/* Mission / Values / Vision */}
      <Row className="justify-content-center my-5 px-3">
        <Col xs={12} md={4} className="mb-3">
          <Card className="h-100 shadow">
            <Card.Body>
              <Card.Title>Our Mission</Card.Title>
              <Card.Text>
                We promote STEM and aerospace innovation at University College Cork through hands-on projects, technical workshops, and student-led space initiatives.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} md={4} className="mb-3">
          <Card className="h-100 shadow">
            <Card.Body>
              <Card.Title>Our Values</Card.Title>
              <Card.Text>
                Innovation, Curiosity, Collaboration, and Academic Excellence.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} md={4} className="mb-3">
          <Card className="h-100 shadow">
            <Card.Body>
              <Card.Title>Our Vision</Card.Title>
              <Card.Text>
                Our vision is to inspire and support the next generation of space and rocket engineers at University College Cork by building a community that values creativity, hands-on learning, and a shared passion for space exploration.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* FAQ Section */}
      <Row className="faq-section justify-content-center">
        <FAQSection />
      </Row>
      <Row className="justify-content-center text-center">
        <Col md={8}>
          <h3 className="mb-4">Have More Questions?</h3>
          <Button
            className="btn btn-primary"
            href=""
            role="button"
            target="_blank"
            rel="noopener noreferrer"
          >
            Contact Us
          </Button>
        </Col>
      </Row>
    {/* Sponsor Marquee */}
    </Container>
  );
}

export default Home;
