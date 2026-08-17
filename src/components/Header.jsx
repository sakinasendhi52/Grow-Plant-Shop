import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

import logo from '../assets/images/header/logo.svg'

function Header() {
  return (
    <Navbar expand="lg" variant="light" className="w-100 position-absolute z-3" style={{ top: 0, left: 0 }}>
      <Container>
        <Navbar.Brand href="#home">
          <img src={logo} alt="Logo" width="120px"/>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav className="">
            <Nav.Link href="#home" className="text-white px-4 py-3 fs-6 fw-semibold link">Home</Nav.Link>
            <Nav.Link href="#link" className="text-white px-4 py-3 fs-6 fw-semibold link">Shop</Nav.Link>
            <Nav.Link href="#link" className="text-white px-4 py-3 fs-6 fw-semibold link">About Us</Nav.Link>
            <Nav.Link href="#link" className="text-white py-3 fs-6 fw-semibold link">Testimonials</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;