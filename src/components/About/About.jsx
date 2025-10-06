import React from 'react';
import './About.css';
import barberImage from '../../assets/images/barber.jpeg';

const About = () => {
  // Dados de experiência
  const experiences = [
    { value: '6+', label: 'Anos de Experiência' },
    { value: '500+', label: 'Clientes Satisfeitos' },
    
  ];

  return (
    <section id="about" className="about-section">
      <h2>Sobre Mim</h2>
      
      <div className="container">
        <div className="about-content">
          <div className="about-image-container">
            <div className="about-image">
              <img src={barberImage} alt="Barbeiro Tom do Corte" />
            </div>
            <div className="experience-badges">
              {experiences.map((exp, index) => (
                <div key={index} className="experience-badge">
                  <div className="badge-value">{exp.value}</div>
                  <div className="badge-label">{exp.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="about-text">
            <h3>Tom do Corte</h3>
            <p className="about-tagline">Transformando estilos, criando confiança</p>
            
            <p>
              Olá! Sou o profissional por trás da Tom do Corte. Com mais de uma década de experiência, 
              desenvolvi uma paixão por transformar não apenas o visual, mas também a confiança dos meus clientes.
            </p>
            
            <p>
              Minha jornada começou com um simples amor pela arte da barbearia, que evoluiu para um 
              compromisso com a excelência e a inovação. Cada corte que faço é uma oportunidade de criar 
              algo único que reflita a personalidade e o estilo de cada cliente.
            </p>
            
            <p>
              Trabalho com as melhores técnicas e produtos do mercado, combinando métodos tradicionais 
              com tendências contemporâneas para oferecer resultados excepcionais.
            </p>
            
            <div className="about-signature">
              <p>Venha conhecer e transformar seu visual!</p>
              <div className="signature">Tom do Corte</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;