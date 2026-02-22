
import Container from 'react-bootstrap/Container';
import Carousel from 'react-bootstrap/Carousel';



export default function AppTestimonials(){

    return(
        
     
    <section id="Testimonials" className="testimonials-section">
      <Container fluid className="testimonial-overlay">

        <div className="title">
          <h2>Client testimonials</h2>
          <span>what client says about us</span>
        </div>

        <Carousel slide={false} controls={false} indicators={true}>
          <Carousel.Item>
            <blockquote className='ts1'>
              <p>
                Corporate transformed our online presence with their innovative
                solutions. Their team is professional, responsive, and truly
                cares about delivering results. Highly recommended!
              </p>

              <div className="author">
                <span className="name">Jasmine Perry</span>
                <span className="job">Accountant</span>
              </div>
            </blockquote>
          </Carousel.Item>

          <Carousel.Item>
            <blockquote>
              <p>
                Amazing service and outstanding support. Corporate transformed
                solutions. Their team is professional, responsive, and truly
                cares about delivering results.
              </p>

              <div className="author">
                <span className="name">Michael Brown</span>
                <span className="job">Business Owner</span>
              </div>
            </blockquote>
          </Carousel.Item>
     
 <Carousel.Item>
            <blockquote>
              <p>
                Amazing service and outstanding support. They built our website
                exactly as we imagined.Corporate transformed our online presence with their innovative
                solutions. 
              </p>

              <div className="author">
                <span className="name">Michael Brown</span>
                <span className="job">Business Owner</span>
              </div>
            </blockquote>
          </Carousel.Item>

        </Carousel>

      </Container>
    </section>

        
    );
}