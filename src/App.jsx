import React from 'react';
import './App.css';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Carousel from './components/Carousel/Carousel';
import About from './components/About/About';
import Testimonials from './components/Testimonials/Testimonials';
import Appointment from './components/Appointment/Appointment';
import gdevLogo from './assets/images/gdev.png'; // Ajuste a extensão conforme necessário

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Carousel />
        <About />
        <Testimonials />
        <Appointment />
      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-branding">
              <h3>Tom do Corte</h3>
              <p>Estilo e precisão em cada corte</p>
            </div>
            
            <div className="footer-copyright">
              <p>&copy; {new Date().getFullYear()} Tom do Corte. Todos os direitos reservados.</p>
            </div>
            
            <div className="footer-developer">
              <p>Desenvolvido por</p>
              <a href="https://guilhermegarbelini.com/" target="_blank" rel="noopener noreferrer" className="gdev-logo-link">
                <img src={gdevLogo} alt="Gdev Logo" className="gdev-logo-img" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;