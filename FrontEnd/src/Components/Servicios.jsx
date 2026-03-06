import React from 'react';
import imagen1 from '../assets/imagen1.jpeg';
import imagen2 from '../assets/imagen2.jpeg';
import './Servicio.css';

const RepuestosPage = () => {
  return (
    <div className='repuestos-container'>
      <h2 className='repuestos-title'>Repuestos</h2>
      <p className='repuestos-description'>Aquí encontrarás una selección de repuestos disponibles:</p>
      <div className='repuestos-list'>
        <div className='repuestos-item'>
          <img src={imagen1} alt='Repuesto 1' className='repuestos-item-img' />
          <span className='repuestos-item-name'>Repuesto 1</span>
          <span className='repuestos-item-price'>$XX.XX</span>
        </div>
        <div className='repuestos-item'>
          <img src={imagen2} alt='Repuesto 2' className='repuestos-item-img' />
          <span className='repuestos-item-name'>Repuesto 2</span>
          <span className='repuestos-item-price'>$XX.XX</span>
        </div>
        {/* Agrega más repuestos según sea necesario */}
      </div>
    </div>
  );
};

export default RepuestosPage;
