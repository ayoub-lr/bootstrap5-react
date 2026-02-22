import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';




export default function Appfooter(){

    return(

<section class="py-5" id='footer'>

    <Container fluid>
      <Row>
        <Col>
        <div className='text-center'>© 2026 Corporate. All Right Reserved.</div>

         <div className='footer_icon'>
            <a href="https://instagram.com" target="_blank"><i class="fa-brands fa-instagram fa-2xl"></i></a>
            <a href="https://facebook.com" target="_blank"><i class="fa-brands fa-facebook fa-2xl"></i></a>
            <a href="https://linkedin.com" target="_blank"><i class="fa-brands fa-square-linkedin fa-2xl"></i></a>
        </div>
        </Col>
      </Row>

    </Container>

</section>
       
    );
}