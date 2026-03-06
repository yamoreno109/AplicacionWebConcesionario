import React, { useState } from 'react';
import Imagen1 from '../assets/icono1.png'; // Importa la imagen 1
import Imagen2 from '../assets/icono2.png'; // Importa la imagen 2
import Imagen3 from '../assets/icono3.png'; // Importa la imagen 3
import Imagen4 from '../assets/icono4.png'; // Importa la imagen 4
import './HeroSection.css';

const HeroSection = () => {
  const [showButtons, setShowButtons] = useState(false);

  const toggleButtons = () => {
    setShowButtons(!showButtons);
  };

  const redirectToAutos = () => {
    window.location.href = '/autos';
  };
  const redirectToServicio = () => {
    window.location.href = '/servicios';
  };
  const redirectToPrueba = () => {
    window.location.href = '/prueba';
  };
  const redirectToSimulacion = () => {
    window.location.href = '/simulacion';
  };
  return (
    <section className='hero-section'>
      <div className='hero-image' />
      <h1>Innovación en cada kilómetro</h1>
      <button className='explore-button' onClick={toggleButtons}>
        Explorar
      </button>
      {showButtons && (
        <div className='additional-buttons'>
          <button className='hero-button' onClick={redirectToAutos}>
            <img src={Imagen1} alt='Imagen 1' />
            <span>Autos y Precios</span>
          </button>
          <button className='hero-button' onClick={redirectToServicio}>
            <img src={Imagen2} alt='Imagen 2' />
            <span>Repuestos</span>
          </button>
          <button className='hero-button' onClick={redirectToPrueba}>
            <img src={Imagen3} alt='Imagen 3' />
            <span>Agenda tu prueba de manejo</span>
          </button>
          <button className='hero-button' onClick={redirectToSimulacion}>
            <img src={Imagen4} alt='Imagen 4' />
            <span>Simula tu crédito</span>
          </button>
        </div>
      )}
    </section>
  );
};

export default HeroSection;
