import Container from 'react-bootstrap/Container';
import Image from 'react-bootstrap/Image';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import img1 from '../assets/images/img1.jpg';
import ProgressBar from 'react-bootstrap/ProgressBar';


export default function AppAbout(){
     const now = 80;
     const now2 = 60;
     const now3 = 60;
    return(

  <section id='About' className="py-5" >
    <Container>

        <div className='title'>
            <h2>About US</h2>
            <span>learn more about us</span>
        </div>

      <Row>

        <Col sm={6}>
        <Image src={img1} fluid />
        </Col>

         <Col sm={6} >
         <p>
             Welcome to Corporate, where professionalism meets innovation. 
             We are dedicated to helping businesses and individuals achieve their goals 
             with tailored solutions that inspire growth and success. Our team combines expertise, 
             creativity, and technology to deliver services that truly make a difference. At Corporate, 
             we value trust, integrity, and long-term partnerships. </p>
        <p>
             We believe every client deserves personalized attention and results that exceed expectations. 
             Whether you’re looking to strengthen your brand, streamline operations, or plan for the future,
             we are here to guide you every step of the way. Corporate is more than a name—it’s your partner in progress.
         </p>
        
         <div className='about_content'>
           <h6>FRONT END</h6>
           <ProgressBar now={now} label={`${now}%`} />
         </div>

         <div className='about_content'>
           <h6>BACK END</h6>
           <ProgressBar now={now2} label={`${now2}%`} />
         </div>

         <div className='about_content'>
           <h6> DESIGN </h6>
           <ProgressBar now={now3} label={`${now3}%`} />
         </div>



        </Col>

      </Row>
    </Container>

</section>

    );
} 