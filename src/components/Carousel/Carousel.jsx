import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import './Carousel.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Importe as imagens locais
import haircut1 from '../../assets/images/haircut-1.jpg';
import haircut2 from '../../assets/images/haircut-2.jpg';
import haircut3 from '../../assets/images/haircut-3.jpg';
import haircut4 from '../../assets/images/haircut-4.jpg';

const Carousel = () => {
  // Estado para controlar o número de slides a mostrar
  const [slidesToShow, setSlidesToShow] = useState(3);
  const [isMobile, setIsMobile] = useState(false);

  // Função para atualizar o número de slides com base na largura da tela
  const updateSlidesToShow = () => {
    if (window.innerWidth < 768) {
      setSlidesToShow(1);
      setIsMobile(true);
    } else if (window.innerWidth < 1024) {
      setSlidesToShow(2);
      setIsMobile(false);
    } else {
      setSlidesToShow(3);
      setIsMobile(false);
    }
  };

  // Efeito para atualizar o número de slides quando a janela é redimensionada
  useEffect(() => {
    // Configuração inicial
    updateSlidesToShow();
    
    // Adicionar listener para redimensionamento
    window.addEventListener('resize', updateSlidesToShow);
    
    // Cleanup
    return () => {
      window.removeEventListener('resize', updateSlidesToShow);
    };
  }, []);

  // Configurações do carrossel
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: !isMobile,
    centerMode: isMobile,
    centerPadding: '0px',
    adaptiveHeight: true
  };

  // Dados dos cortes
  const haircuts = [
    {
      id: 1,
      name: 'Fade Moderno',
      image: haircut1,
      description: 'Corte fade com textura no topo, perfeito para um visual moderno e elegante.'
    },
    {
      id: 2,
      name: 'Pompadour Clássico',
      image: haircut2,
      description: 'Estilo clássico atemporal com laterais limpas e volume no topo.'
    },
    {
      id: 3,
      name: 'Undercut com Barba',
      image: haircut3,
      description: 'Undercut estiloso combinado com barba bem aparada para um visual completo.'
    },
    {
      id: 4,
      name: 'Crew Cut Moderno',
      image: haircut4,
      description: 'Corte curto e prático com fade limpo, ideal para o dia a dia.'
    }
  ];

  return (
    <section id="services" className="carousel-section">
      <h2>Nossos Cortes</h2>
      
      <p className="section-description">
        Confira alguns dos estilos que oferecemos para transformar seu visual
      </p>
      
      <div className="container">
        <div className="carousel-container">
          <Slider {...settings}>
            {haircuts.map(haircut => (
              <div key={haircut.id} className="haircut-slide">
                <div className="haircut-card">
                  <div className="haircut-image">
                    <img src={haircut.image} alt={haircut.name} />
                  </div>
                  <div className="haircut-info">
                    <h3>{haircut.name}</h3>
                    <p>{haircut.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Carousel;