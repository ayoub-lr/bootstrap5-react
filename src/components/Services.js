import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

export default function Appservices (){

    return(

    <section id='Services' > 
          <Container>
            <div className="title">
           <h2>Our Services</h2>
           <span>Services We Provide</span>
           </div>

<Row className="services g-4">

  <Col sm={4}>
    <div className="service-box">
      <div className='icon'><i className="fa-brands fa-bootstrap"></i></div>
      <h3>Responsive Design</h3>
      <p>
        Responsive design ensures your website looks great and functions seamlessly on any device.
      </p>
    </div>
  </Col>

  <Col sm={4}>
    <div className="service-box">
      <div className='icon'><i className="fa-solid fa-brush"></i></div>
      <h3>Creative Design</h3>
      <p>
        Creative design transforms ideas into visually striking experiences.
      </p>
    </div>
  </Col>

  <Col sm={4}>
    <div className="service-box">
      <div className='icon'><i className="fa-brands fa-sistrix"></i></div>
      <h3>SEO Optimized</h3>
      <p>
        SEO optimized design boosts your website’s visibility and engagement.
      </p>
    </div>
  </Col>


  <Col sm={4}>
    <div className="service-box">
      <div className='icon'><i className="fa-solid fa-hands-asl-interpreting"></i></div>
      <h3>Retina Ready</h3>
      <p>
        Retina ready design delivers crisp, high-resolution visuals on modern devices. It enhances clarity, sharpness, and detail, ensuring your website looks stunning and professional on every screen.
      </p>
    </div>
  </Col>

  <Col sm={4}>
    <div className="service-box">
      <div className='icon'><i className="fa-brands fa-firefox"></i></div>
      <h3>Brower Compatibility</h3>
      <p>
       Browser compatibility ensures your website works seamlessly across all major browsers. It guarantees consistent performance, design, and functionality, providing every visitor with a smooth, reliable, and professional experience.
      </p>
    </div>
  </Col>

  <Col sm={4}>
    <div className="service-box">
      <div className='icon'><i className="fa-solid fa-comments-dollar"></i></div>
      <h3>Customer Support</h3>
      <p>
      Customer support provides timely, helpful assistance to ensure satisfaction and trust. Our dedicated team resolves issues, answers questions, and guides users, creating a positive, reliable experience.
      </p>
    </div>
  </Col>

</Row>

  

</Container>

</section>  

    );


}