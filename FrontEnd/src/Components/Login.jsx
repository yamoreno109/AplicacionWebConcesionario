import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import './Login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (event) => {
    event.preventDefault();
    const data = {
      username: username,
      password: password,
    };

    try {
      const response = await fetch('http://localhost:4000/Login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        login(); // Actualiza el estado de autenticación
        navigate('/'); // Redirige al usuario a la página de inicio
      } else {
        setErrorMessage(result.message);
      }
    } catch (error) {
      console.error('Error al realizar la solicitud:', error);
      setErrorMessage('Ocurrió un error al iniciar sesión.');
    }
  };

  return (
    <div className='login-container'>
      <h1>Inicio de sesión</h1>
      <form onSubmit={handleLogin}>
        <label htmlFor='username'>Nombre de usuario:</label>
        <input type='text' id='username' value={username} onChange={(event) => setUsername(event.target.value)} />
        <label htmlFor='password'>Contraseña:</label>
        <input type='password' id='password' value={password} onChange={(event) => setPassword(event.target.value)} />
        <button type='submit'>Iniciar sesión</button>
        {errorMessage && <p className='error-message'>{errorMessage}</p>}
      </form>
    </div>
  );
};

export default Login;
