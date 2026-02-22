import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';



export default function AppHeader (){
    return( 

<Navbar expand="lg" className="bg-body-tertiary py-3">
      <Container>
        {/* LOGO / NAME */}
        <Navbar.Brand href="#home" className="fw-bold">
          Ayoub Oulghrini
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          {/* MENU RIGHT */}
          <Nav className="ms-auto text-center">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#About">About</Nav.Link>
            <Nav.Link href="#Services">Services</Nav.Link>
            <Nav.Link href="#Works">Works</Nav.Link>
            <Nav.Link href="#Teams">Teams</Nav.Link>
            <Nav.Link href="#Testimonials">Testimonials</Nav.Link>
            <Nav.Link href="#Pricing">Pricing</Nav.Link>
            <Nav.Link href="#Contact">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

    
    )
   

} 

