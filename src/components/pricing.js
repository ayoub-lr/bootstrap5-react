import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import ListGroup from 'react-bootstrap/ListGroup';


export default function AppPricing() {
    return(


    <section id="Pricing"  className="py-5" >

        <Container>
          
        <div className='title'>
            <h2>Pricing & plans</h2>
            <span>check our pricing & plans</span>
        </div>

      <Row className="g-4 pricing-section">

  {/* BASIC */}
  <Col xs={12} md={4}>
    <div className="pricing-card">
      <div className="pricing-header">
        <h3>BASIC</h3>
        <div className="price">£49</div>
      </div>

      <ul className="pricing-list">
        <li>Wireframing</li>
        <li>Visual Design</li>
        <li>5 Pages</li>
        <li>Free Hosting</li>
        <li>Support & Assistance</li>
      </ul>

      <button className="pricing-btn">Order Now</button>
    </div>
  </Col>

  {/* PREMIUM */}
  <Col xs={12} md={4}>
    <div className="pricing-card featured">
      <div className="pricing-header">
        <h3>PREMIUM</h3>
        <div className="price">£149</div>
      </div>

      <ul className="pricing-list">
        <li>Wireframing</li>
        <li>Visual Design</li>
        <li>15 Pages</li>
        <li>Free Hosting</li>
        <li>Support & Assistance</li>
      </ul>

      <button className="pricing-btn">Order Now</button>
    </div>
  </Col>

  {/* ULTIMATE */}
  <Col xs={12} md={4}>
    <div className="pricing-card">
      <div className="pricing-header">
        <h3>ULTIMATE</h3>
        <div className="price">£349</div>
      </div>

      <ul className="pricing-list">
        <li>Wireframing</li>
        <li>Visual Design</li>
        <li>Unlimited Pages</li>
        <li>Free Hosting</li>
        <li>Support & Assistance</li>
      </ul>

      <button className="pricing-btn">Order Now</button>
    </div>
  </Col>

</Row>


    </Container>


</section>

    );
}