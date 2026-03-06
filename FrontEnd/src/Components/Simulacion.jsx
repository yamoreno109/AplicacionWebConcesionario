import React, { useState } from 'react';
import './Simulacion.css';

const SimulacionCredito = () => {
  const [monto, setmonto] = useState('');
  const [plazo, setplazo] = useState('');
  const [interes, setinteres] = useState('');
  const [pagomensual, setpagomensual] = useState(null);

  const calcularpagomensual = (principal, years, interestRate) => {
    const pagomensual = interestRate / 100 / 12;
    const numberOfPayments = years * 12;
    const numerator = pagomensual * Math.pow(1 + pagomensual, numberOfPayments);
    const denominator = Math.pow(1 + pagomensual, numberOfPayments) - 1;
    return principal * (numerator / denominator);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payment = calcularpagomensual(monto, plazo, interes);
    setpagomensual(payment.toFixed(2));
  };

  return (
    <div className='simulacion-credito-container'>
      <h2>Simulación de Crédito</h2>
      <form onSubmit={handleSubmit} className='simulacion-credito-form'>
        <label htmlFor='amount'>Monto del Préstamo:</label>
        <input type='number' id='amount' value={monto} onChange={(e) => setmonto(e.target.value)} required />

        <label htmlFor='term'>Plazo en Años:</label>
        <input type='number' id='term' value={plazo} onChange={(e) => setplazo(e.target.value)} required />

        <label htmlFor='rate'>Tasa de Interés (%):</label>
        <input type='number' id='rate' value={interes} onChange={(e) => setinteres(e.target.value)} required />

        <div className='button-container'>
          <button type='submit'>Calcular</button>
        </div>
      </form>

      {pagomensual !== null && (
        <div className='resultado'>
          <h3>Pago Mensual: ${pagomensual}</h3>
        </div>
      )}
    </div>
  );
};

export default SimulacionCredito;
