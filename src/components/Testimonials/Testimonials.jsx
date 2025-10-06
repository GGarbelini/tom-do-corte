import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Carlos Silva',
      role: 'Cliente há 3 anos',
      content: 'O melhor barbeiro da cidade! Sempre saio com um visual incrível e o atendimento é excepcional.',
      rating: 5
    },
    {
      id: 2,
      name: 'André Oliveira',
      role: 'Cliente há 1 ano',
      content: 'Transformou completamente meu visual. A atenção aos detalhes é impressionante.',
      rating: 5
    },
    {
      id: 3,
      name: 'Marcos Santos',
      role: 'Cliente há 2 anos',
      content: 'Ambiente agradável e profissionalismo de primeira. Recomendo a todos que buscam qualidade.',
      rating: 5
    }
  ];

  // Função para renderizar as estrelas de avaliação
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <span key={i} className={i < rating ? 'star filled' : 'star'}>
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <section className="testimonials-section">
      <h2>Depoimentos</h2>
      <p className="section-description">
        O que nossos clientes dizem sobre nós
      </p>
      
      <div className="container">
        <div className="testimonials-grid">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-content">
                <div className="quote-icon">&quot;</div>
                <p>{testimonial.content}</p>
              </div>
              
              <div className="testimonial-footer">
                <div className="testimonial-info">
                  <div className="testimonial-name">{testimonial.name}</div>
                  <div className="testimonial-role">{testimonial.role}</div>
                </div>
                <div className="testimonial-rating">
                  {renderStars(testimonial.rating)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;