import React, { useState } from 'react';
import { Navbar as BsNavbar, Nav, Offcanvas } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../App.css';

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <>
      <BsNavbar expand="xl" className="bg-dark-blue navbar-dark sticky-top">
        <div className="container-fluid px-3">
          <div className="row align-items-center w-100 g-0">

            {/* LEFT: Brand */}
            <div className="col-4 text-start">
              <BsNavbar.Brand as={Link} to="/" className="d-none d-xl-block">
                UCC Rocket and Space Exploration Society
              </BsNavbar.Brand>
              <BsNavbar.Brand as={Link} to="/" className="d-block d-xl-none">
                UCC RESS
              </BsNavbar.Brand>
            </div>

            {/* CENTER: Logo */}
            <div className="col-4 text-center">
              <BsNavbar.Brand as={Link} to="/">
                <img id="logo_res" src="/logo_res.png" alt="RES logo" />
              </BsNavbar.Brand>
            </div>

            {/* RIGHT: Buttons (desktop) and Toggler (mobile) */}
            <div className="col-4 text-end">

              {/* Desktop buttons (≥ xl) */}
              <div className="d-none d-xl-flex justify-content-end gap-4 align-items-center text-white">
                <Nav.Link as={Link} to="/">Home</Nav.Link>
                <Nav.Link as={Link} to="/about">About</Nav.Link>
                <Nav.Link as={Link} to="/gallery">Gallery</Nav.Link>
                <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
              </div>

              {/* Mobile toggler (< xl) */}
              <button
                type="button"
                className="navbar-toggler d-xl-none"
                aria-label="Toggle navigation"
                aria-controls="mainOffcanvasMenu"
                aria-expanded={showMenu ? 'true' : 'false'}
                onClick={() => setShowMenu(true)}
              >
                <span className="navbar-toggler-icon"></span>
              </button>
            </div>
          </div>
        </div>
      </BsNavbar>

      {/* Offcanvas menu for mobile */}
      <Offcanvas
        id="mainOffcanvasMenu"
        placement="end"
        className="bg-dark-blue text-white d-xl-none"
        show={showMenu}
        onHide={() => setShowMenu(false)}
        scroll
        backdrop={false}
      >
        <Offcanvas.Header closeButton closeVariant="white">
          <Offcanvas.Title>Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column align-items-start gap-2 w-100">
            <Nav.Link as={Link} to="/" onClick={() => setShowMenu(false)}>Home</Nav.Link>
            <Nav.Link as={Link} to="/about" onClick={() => setShowMenu(false)}>About</Nav.Link>
            <Nav.Link as={Link} to="/gallery" onClick={() => setShowMenu(false)}>Gallery</Nav.Link>
            <Nav.Link as={Link} to="/contact" onClick={() => setShowMenu(false)}>Contact</Nav.Link>
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
}

export default Navbar;
