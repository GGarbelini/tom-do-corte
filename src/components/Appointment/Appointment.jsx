import React from 'react';
import './Appointment.css';

const Appointment = () => {
  // URL para o sistema de agendamento
  const schedulingUrl = "https://www.fresha.com/pt/a/tom-do-corte-barber-shop-vila-nova-de-famalicao-avenida-de-franca-971-n7xi86pz/booking?menu=true&pId=1312817&cartId=349d846a-dcbd-4287-88ae-28cf7ae8bfc5&fbclid=PAT01DUANOckBleHRuA2FlbQIxMAABpx7OHKU0QCWdOFXI47V029vvvgrwQbASyqGMQDYg1KHvl8_luPKBTD3xgMJp_aem_Xr2AQNy4b3taqblLLlP-AQ"; // Substitua pela URL real
  
  return (
    <section id="appointment" className="appointment-section">
      <div className="overlay"></div>
      <div className="container">
        <div className="appointment-content">
          <h2>Agende seu Horário</h2>
          <p className="appointment-description">
            Transforme seu visual com um corte personalizado. Agende agora e experimente o melhor serviço de barbearia da cidade.
          </p>
          <a href={schedulingUrl} target="_blank" rel="noopener noreferrer" className="appointment-button">
            Agendar Agora
          </a>
        </div>
      </div>
    </section>
  );
};

export default Appointment;