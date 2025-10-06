import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1>Tom do Corte</h1>
        <p>Estilo e precisão em cada corte</p>
        <a href="https://www.fresha.com/pt/a/tom-do-corte-barber-shop-vila-nova-de-famalicao-avenida-de-franca-971-n7xi86pz/booking?menu=true&pId=1312817&cartId=349d846a-dcbd-4287-88ae-28cf7ae8bfc5&fbclid=PAT01DUANOckBleHRuA2FlbQIxMAABpx7OHKU0QCWdOFXI47V029vvvgrwQbASyqGMQDYg1KHvl8_luPKBTD3xgMJp_aem_Xr2AQNy4b3taqblLLlP-AQ" target="_blank" className="cta-button">Agende Agora</a>
      </div>
    </section>
  );
};

export default Hero;