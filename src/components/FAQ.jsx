import { Container, Row, Col, Accordion } from "react-bootstrap";

function FAQSection() {
  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col xs={12} md={10} lg={8}>
          <h2 className="text-center mb-4">Frequently Asked Questions</h2>

          <h4 className="faq-subtitle my-4 text-center">Questions from students:</h4>
          <Accordion flush>
            <Accordion.Item eventKey="0">
              <Accordion.Header>Do I need to study engineering to join?</Accordion.Header>
              <Accordion.Body>
                Not at all! We welcome students from all disciplines who are interested in space, engineering, science communication, design, or leadership.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="1">
              <Accordion.Header>Do I need technical experience?</Accordion.Header>
              <Accordion.Body>
                Nope — we train all members through hands-on workshops, team projects, and mentorship. Enthusiasm and curiosity are all you need!
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="2">
              <Accordion.Header>What kind of projects will I work on?</Accordion.Header>
              <Accordion.Body>
                Our members build rockets, test propulsion systems, conduct outreach, and enter competitions. You might help build payloads, code simulations, or design posters.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="3">
              <Accordion.Header>How do I become a member?</Accordion.Header>
              <Accordion.Body>
                Just fill out our{" "}
                <a href="https://docs.google.com/forms/d/e/1FAIpQLSd-Dv4bfzv6y5ttbzL9WWMH4IocMnAuVeb_WZuCExTd0tk8cQ/viewform"
                  target="_blank" rel="noopener noreferrer">registration form</a>{" "}
                and we’ll contact you with next steps.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="4">
              <Accordion.Header>Are there leadership opportunities?</Accordion.Header>
              <Accordion.Body>
                Yes! We have leadership roles in engineering, outreach, design, logistics, and more. Elections or appointments are held throughout the academic year.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="5">
              <Accordion.Header>How often do you meet?</Accordion.Header>
              <Accordion.Body>
                We usually meet twice per week for team meetings, events, and workshops. Meeting times may vary depending on active projects.
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>

          <h4 className="faq-subtitle my-4 text-center">Questions from sponsors:</h4>
          <Accordion flush>
            <Accordion.Item eventKey="6">
              <Accordion.Header>Do you accept sponsorships or partnerships?</Accordion.Header>
              <Accordion.Body>
                Yes! We actively collaborate with organisations that share our passion for STEM, aerospace, and student innovation. Sponsorships help us fund materials, travel, events, and outreach initiatives.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="7">
              <Accordion.Header>What types of sponsorship opportunities are available?</Accordion.Header>
              <Accordion.Body>
                We offer multiple sponsorship tiers, including financial support, in-kind donations (e.g. materials, equipment), mentorship, or event co-hosting. Each tier comes with tailored visibility and engagement benefits.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="8">
              <Accordion.Header>How do sponsors benefit from supporting UCC REP?</Accordion.Header>
              <Accordion.Body>
                Sponsors receive visibility at events, on our rockets, apparel, digital media, and printed materials. We also offer collaboration opportunities, direct engagement with students, and co-branding possibilities.
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="9">
              <Accordion.Header>How can we get in touch to discuss sponsorship?</Accordion.Header>
              <Accordion.Body>
                Please contact us via our{" "}
                <a href="/contact">Contact page</a> or email us at{" "}
                <a href="mailto:rocketry@uccsocieties.ie">rocketry@uccsocieties.ie</a>.
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </Col>
      </Row>
    </Container>
  );
}

export default FAQSection;
