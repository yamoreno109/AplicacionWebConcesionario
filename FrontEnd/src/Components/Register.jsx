import React, { useState } from 'react';
import './Register.css';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleRegister = async (event) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      setErrorMessage('Las contraseñas no coinciden.');
      return;
    }

    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          username,
          password,
        }),
      });

      const data = await response.json();

      if (data.success) {
        // Redirigir al usuario a la página de inicio de sesión
        window.location.href = '/login';
      } else {
        setErrorMessage(data.message);
      }
    } catch (error) {
      console.error(error);
      setErrorMessage('Ocurrió un error al registrarse.');
    }
  };

  return (
    <div className='register-container'>
      <h1>Registro</h1>
      <form onSubmit={handleRegister}>
        <label htmlFor='name'>Nombre:</label>
        <input type='text' id='name' value={name} onChange={(event) => setName(event.target.value)} />
        <label htmlFor='apellido'>Apellido:</label>
        <input type='apellido' id='apellido' value={email} onChange={(event) => setEmail(event.target.value)} />
        <label htmlFor='direccion'>Direccion:</label>
        <input type='direccion' id='direccion' value={email} onChange={(event) => setEmail(event.target.value)} />
        <label htmlFor='telefono'>Telefono:</label>
        <input type='telefono' id='telefono' value={email} onChange={(event) => setEmail(event.target.value)} />
        <label htmlFor='email'>Email:</label>
        <input type='email' id='email' value={email} onChange={(event) => setEmail(event.target.value)} />
        <label htmlFor='username'>Usuario:</label>
        <input type='text' id='username' value={username} onChange={(event) => setUsername(event.target.value)} />
        <label htmlFor='password'>Contraseña:</label>
        <input type='password' id='password' value={password} onChange={(event) => setPassword(event.target.value)} />
        <label htmlFor='confirmPassword'>Confirmar contraseña:</label>
        <input
          type='password'
          id='confirmPassword'
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
        />
        <button type='submit'>Registrarse</button>
        {errorMessage && <p className='error-message'>{errorMessage}</p>}
      </form>
    </div>
  );
};

export default Register;
