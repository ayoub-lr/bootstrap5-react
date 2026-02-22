import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import img1 from '../assets/images/img4.jpg';
import img2 from '../assets/images/img2.jpg';
import img3 from '../assets/images/img3.jpg';
import img11 from '../assets/images/img11.jpg';
import img14 from '../assets/images/img14.jpg';
import img15 from '../assets/images/img15.jpg';


export default function AppWorks() {

    return(

   <section id="Works"  class="py-5">
    <Container>

        <div className="title">
           <h2>Our works</h2>
           <span>our awesome works</span>
        </div>

      <Row className="g-4">
        

        <Col sm={4}>
        <div className="image-card">
          <Image src={img1} rounded />

           <div className="overlay">
              <h4>Web Design</h4>
              <p>Modern & responsive design</p>
            </div>
        </div>
        </Col>

        <Col sm={4}>
        <div className="image-card">
          <Image src={img2} rounded />

           <div className="overlay">
              <h4>Responsive Design</h4>
              <p>Modern & responsive design</p>
            </div>
        </div>
        </Col>

        
        <Col sm={4}>
        <div className="image-card">
          <Image src={img3} rounded />

           <div className="overlay">
              <h4>Programmation</h4>
              <p>Modern & responsive design</p>
            </div>
        </div>
        </Col>


      
        <Col sm={4}>
        <div className="image-card">
          <Image src={img11} rounded />

           <div className="overlay">
              <h4>Web Design</h4>
              <p>Modern & responsive design</p>
            </div>
        </div>
        </Col>

        <Col sm={4}>
        <div className="image-card">
          <Image src={img14} rounded />

           <div className="overlay">
              <h4>Responsive Design</h4>
              <p>Modern & responsive design</p>
            </div>
        </div>
        </Col>

        
        <Col sm={4}>
        <div className="image-card">
          <Image src={img15} rounded />

           <div className="overlay">
              <h4>Programmation</h4>
              <p>Modern & responsive design</p>
            </div>
        </div>
        </Col>
       
      </Row>

    </Container>

    </section>


    );


}