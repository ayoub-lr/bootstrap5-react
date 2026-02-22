
import Carousel from 'react-bootstrap/Carousel';
import slide1 from "../assets/images/slide1.jpg";
import slide2 from "../assets/images/slide2.jpg";
import slide3 from "../assets/images/slide3.jpg";
        


export default function Hero() {
  return (
    <Carousel fade>
      
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={slide1}
          alt="First slide"
        />
        <Carousel.Caption>
          <h3>First slide</h3>
          <p>Nulla vitae elit libero.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src={slide2}
          alt="Second slide"
        />
        <Carousel.Caption>
          <h3>Second slide</h3>
          <p>Lorem ipsum dolor sit amet.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src={slide3}
          alt="Third slide"
        />
        <Carousel.Caption>
          <h3>Third slide</h3>
          <p>Praesent commodo cursus magna.</p>
        </Carousel.Caption>
      </Carousel.Item>

    </Carousel>

    
  );
}

