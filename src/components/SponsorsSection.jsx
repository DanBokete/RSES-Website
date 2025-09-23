import React, { useMemo } from "react";
import { Carousel, Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../App.css";

// Import sponsor images using Vite’s glob
const goldImports = import.meta.glob("../assets/sponsors/golden/*.{png,jpg,jpeg,svg,webp}", { eager: true });
const silverImports = import.meta.glob("../assets/sponsors/silver/*.{png,jpg,jpeg,svg,webp}", { eager: true });
const supportImports = import.meta.glob("../assets/sponsors/supporters/*.{png,jpg,jpeg,svg,webp}", { eager: true });

// Convert import.meta.glob objects to arrays
function parseSponsors(mods) {
  return Object.entries(mods).map(([path, mod]) => {
    const file = path.split("/").pop(); // e.g. cadence.com.png
    const name = file.replace(/\.[^.]+$/, ""); // cadence.com
    const src = mod.default || mod;
    return {
      name,
      src,
      href: "/sponsors",
      // https: ${name} // https://${name}
    };
  });
}

// Group into chunks
function chunk(array, size) {
  return array.reduce((acc, _, i) => {
    if (i % size === 0) acc.push(array.slice(i, i + size));
    return acc;
  }, []);
}

export default function SponsorsSection() {
  const gold = useMemo(() => parseSponsors(goldImports), []);
  const silver = useMemo(() => parseSponsors(silverImports), []);
  const supporters = useMemo(() => parseSponsors(supportImports), []);

  return (
    <section className="sponsors-section bg-black text-white py-5 d-flex justify-content-center">
      <Container className="text-center">

        {/* Gold Sponsors */}
        {gold.length > 0 && (
          <>
            <h3 className="text-gold mb-3">Gold Sponsors</h3>
            <Carousel interval={4000} indicators={false} className="mb-5">
              {gold.map((sponsor, idx) => (
                <Carousel.Item key={`gold-${idx}`}>
                  <div className="sponsor-slide">
                    <Link to={sponsor.href}>
                      <img
                        src={sponsor.src}
                        alt={sponsor.name}
                        className="img-fluid sponsor-logo sponsor-logo--gold"
                      />
                    </Link>
                  </div>
                </Carousel.Item>
              ))}
            </Carousel>
          </>
        )}

        {/* Silver Sponsors */}
        {silver.length > 0 && (
          <>
            <h3 className="text-silver mb-3">Silver Sponsors</h3>
            <Carousel interval={4000} indicators={false} className="mb-5">
              {chunk(silver, 2).map((pair, idx) => (
                <Carousel.Item key={`silver-${idx}`}>
                  <Row className="sponsor-slide">
                    {pair.map((s, i) => (
                      <Col
                        key={i}
                        xs={10}
                        sm={6}
                        md={5}
                        lg={4}
                        className="d-flex justify-content-center mb-3"
                      >
                        <Link to={s.href}>
                          <img
                            src={s.src}
                            alt={s.name}
                            className="img-fluid sponsor-logo sponsor-logo--silver"
                          />
                        </Link>
                      </Col>
                    ))}
                  </Row>
                </Carousel.Item>
              ))}
            </Carousel>
          </>
        )}

        {/* Supporters */}
        {supporters.length > 0 && (
          <>
            <h3 className="text-white mb-3">Supporters</h3>
            <Row className="sponsor-slide g-4 mt-3">
              {supporters.map((s, idx) => (
                <Col
                  key={`support-${idx}`}
                  xs={6}
                  sm={4}
                  md={3}
                  lg={2}
                  className="d-flex justify-content-center"
                >
                  <Link to={s.href}>
                    <img
                      src={s.src}
                      alt={s.name}
                      className="img-fluid sponsor-logo sponsor-logo--supporter"
                    />
                  </Link>
                </Col>
              ))}
            </Row>
          </>
        )}
      </Container>
    </section>
  );
}
