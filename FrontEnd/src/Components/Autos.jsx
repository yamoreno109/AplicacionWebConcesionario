import React from 'react';
import car1 from '../assets/car1.jpeg';
import car2 from '../assets/car2.jpeg';
import car3 from '../assets/car3.jpeg';
import car4 from '../assets/car4.jpeg';
import './autos.css';

const AutosPage = () => {
  return (
    <div className='autos-container'>
      <h2 className='autos-title'>Autos y Precios</h2>
      <div className='autos-list'>
        <div className='autos-item'>
          <img src={car1} alt='Car 1' className='autos-item-img' />
          <span className='autos-item-name'>Auto 1</span>
          <span className='autos-item-price'>$XX,XXX</span>
        </div>
        <div className='autos-item'>
          <img src={car2} alt='Car 2' className='autos-item-img' />
          <span className='autos-item-name'>Auto 2</span>
          <span className='autos-item-price'>$XX,XXX</span>
        </div>
        <div className='autos-item'>
          <img src={car3} alt='Car 3' className='autos-item-img' />
          <span className='autos-item-name'>Auto 3</span>
          <span className='autos-item-price'>$XX,XXX</span>
        </div>
        <div className='autos-item'>
          <img src={car4} alt='Car 4' className='autos-item-img' />
          <span className='autos-item-name'>Auto 4</span>
          <span className='autos-item-price'>$XX,XXX</span>
        </div>
      </div>
    </div>
  );
};

export default AutosPage;
