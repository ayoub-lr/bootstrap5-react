import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import team1 from '../assets/images/team1.jpg';
import team2 from '../assets/images/team2.jpg';
import team3 from '../assets/images/team3.jpg';
import team4 from '../assets/images/team4.jpg';


export default function AppTeams(){

    return(

    <section id='Teams'  class="py-5">

         <Container>

        <div className="title">
           <h2>Our teams</h2>
           <span>some of our experts</span>
        </div>

      <Row>
        

        <Col sm={3}>
        <div className="image-card">

          <Image src={team1} rounded />

           <div className="overlay">
               <div className=' icon'>
            <a href="https://instagram.com" target="_blank"><i class="fa-brands fa-instagram fa-2xl"></i></a>
            <a href="https://facebook.com" target="_blank"><i class="fa-brands fa-facebook fa-2xl"></i></a>
            <a href="https://linkedin.com" target="_blank"><i class="fa-brands fa-square-linkedin fa-2xl"></i></a>
               </div>
           </div>
        </div>
            
            <h3><br/>Gabriel Hart</h3>
            <h6>CEO</h6>
            <p>A skilled, dedicated team driving innovation, collaboration, and success together.</p>
        </Col>

        <Col sm={3}>
        <div className="image-card">

          <Image src={team2} rounded />

           <div className="overlay">
               <div className=' icon'>
            <a href="https://instagram.com" target="_blank"><i class="fa-brands fa-instagram fa-2xl"></i></a>
            <a href="https://facebook.com" target="_blank"><i class="fa-brands fa-facebook fa-2xl"></i></a>
            <a href="https://linkedin.com" target="_blank"><i class="fa-brands fa-square-linkedin fa-2xl"></i></a>
               </div>
           </div>
        </div>
            
            <h3><br/>David Antony</h3>
            <h6>MANGER</h6>
            <p>A skilled, dedicated team driving innovation, collaboration, and success together.</p>
        </Col>

      <Col sm={3}>
        <div className="image-card">

          <Image src={team3} rounded />

           <div className="overlay">
               <div className=' icon'>
            <a href="https://instagram.com" target="_blank"><i class="fa-brands fa-instagram fa-2xl"></i></a>
            <a href="https://facebook.com" target="_blank"><i class="fa-brands fa-facebook fa-2xl"></i></a>
            <a href="https://linkedin.com" target="_blank"><i class="fa-brands fa-square-linkedin fa-2xl"></i></a>
               </div>
           </div>
        </div>
            
            <h3><br/>Nicholas Perry</h3>
            <h6>UX DESIGNER</h6>
            <p>A skilled, dedicated team driving innovation, collaboration, and success together.</p>
        </Col>

        <Col sm={3}>
        <div className="image-card">

          <Image src={team4} rounded />

           <div className="overlay">
               <div className=' icon'>
            <a href="https://instagram.com" target="_blank"><i class="fa-brands fa-instagram fa-2xl"></i></a>
            <a href="https://facebook.com" target="_blank"><i class="fa-brands fa-facebook fa-2xl"></i></a>
            <a href="https://linkedin.com" target="_blank"><i class="fa-brands fa-square-linkedin fa-2xl"></i></a>
               </div>
           </div>
        </div>
            
            <h3><br/>Sarah Wills</h3>
            <h6>DEVELOPER</h6>
            <p>A skilled, dedicated team driving innovation, collaboration, and success together.</p>
        </Col>

     </Row>
        </Container>

        </section>

    );

}