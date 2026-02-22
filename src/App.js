import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import AppHeader from './components/header';
import Hero from './components/hero';
import AppAbout from './components/About';
import Appservices from './components/Services';
import AppWorks from './components/Works';
import AppTeams from './components/Teams';
import AppTestimonials from './components/Testimonials';
import AppPricing from './components/pricing';
import AppContact from './components/Contact';
import Appfooter from './components/footer';



function App() {
  return (
    <div className="App">
      <header> <AppHeader /> </header>
      <main>
         <Hero />
         <AppAbout />
         <Appservices />
         <AppWorks />
         <AppTeams />
         <AppTestimonials />
         <AppPricing />
         <AppContact />
         <Appfooter />

      </main>
     


    </div>
  );
}

export default App;
