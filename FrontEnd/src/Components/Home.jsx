import React from 'react';
import imagenPrincipal from '../assets/concesionaria.jpg'; // Importa la imagen principal
import HeroSection from './HeroSection';
import Footer from './footer';
const HomePage = () => {
  return (
    <div>
      <img src={imagenPrincipal} alt='Imagen Principal' />
      <HeroSection />
      <Footer />
    </div>
  );
};

export default HomePage;
