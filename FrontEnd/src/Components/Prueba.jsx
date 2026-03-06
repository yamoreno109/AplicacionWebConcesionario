import React, { useState } from 'react';
import './Prueba.css';

const Prueba = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Nombre:', name);
    console.log('Email:', email);
    console.log('Teléfono:', phone);
    console.log('Fecha de prueba:', date);
    console.log('Mensaje:', message);
  };

  return (
    <div className='test-drive-form-container'>
      <h2>Solicitud de Prueba de Manejo</h2>
      <form onSubmit={handleSubmit} className='test-drive-form'>
        <label htmlFor='name'>Nombre:</label>
        <input type='text' id='name' value={name} onChange={(e) => setName(e.target.value)} required />

        <label htmlFor='email'>Correo Electrónico:</label>
        <input type='email' id='email' value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label htmlFor='phone'>Teléfono:</label>
        <input type='tel' id='phone' value={phone} onChange={(e) => setPhone(e.target.value)} required />

        <label htmlFor='date'>Fecha para la Prueba:</label>
        <input type='date' id='date' value={date} onChange={(e) => setDate(e.target.value)} required />

        <label htmlFor='message'>Mensaje (opcional):</label>
        <textarea id='message' value={message} onChange={(e) => setMessage(e.target.value)}></textarea>

        <button type='submit'>Enviar Solicitud</button>
      </form>
    </div>
  );
};

export default Prueba;
