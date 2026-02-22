import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';


export default function AppContact(){

return(

    <section id="Contact" className="py-5">

        <Container>

        <div className="title">
          <h2>Client testimonials</h2>
          <span>what client says about us</span>
        </div>

 <Form className="contact-form">

  <Row className="g-3">
    <Col xs={12} md={4}>
      <Form.Control
        type="text"
        placeholder="Full Name"
        className="custom-input"
        required
      />
    </Col>

    <Col xs={12} md={4}>
      <Form.Control
        type="email"
        placeholder="Email Address"
        className="custom-input"
         required
      />
    </Col>

    <Col xs={12} md={4}>
      <Form.Control
        type="tel"
        placeholder="Phone Number"
        className="custom-input"
         required
      />
    </Col>
  </Row>

  <Row className="mt-3">
    <Col xs={12}>
      <Form.Control
        as="textarea"
        rows={4}
        placeholder="Enter your message..."
        className="custom-input"
         required
      />
    </Col>
  </Row>

  <div className="text-center mt-4">
    <Button className="send-btn" type='submit'>
      ENVOYER
    </Button>
  </div>

</Form>
    </Container>


    <div className='maps'>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d337.9026361100193!2d-8.027044938941149!3d31.593668684014688!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdafee8d96179e51%3A0x5950b6534f87adb8!2sMarrakesh!5e1!3m2!1sen!2sma!4v1771759574527!5m2!1sen!2sma"  allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
    </div>

  <Container className="contact-info">
  <Row className="g-4 text-center">

    <Col xs={12} md={4}>
      <div className="info-box">
        <div className="info-icon">
          <i className="fa-solid fa-envelope"></i>
        </div>
        <h5>Email</h5>
        <p>ayoub@gmail.com</p>
      </div>
    </Col>

    <Col xs={12} md={4}>
      <div className="info-box">
        <div className="info-icon">
          <i className="fa-solid fa-phone-volume"></i>
        </div>
        <h5>Phone</h5>
        <p>+212 616455180</p>
      </div>
    </Col>

    <Col xs={12} md={4}>
      <div className="info-box">
        <div className="info-icon">
          <i className="fa-solid fa-map-location-dot"></i>
        </div>
        <h5>Location</h5>
        <p>Marrakech, Morocco</p>
      </div>
    </Col>

  </Row>
</Container>

    </section>

);

}