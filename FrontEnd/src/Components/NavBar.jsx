import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import './NavBar.css';

const NavBar = () => {
  const { isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Actualiza el estado de autenticación
    navigate('/'); // Redirige al usuario a la página de inicio
  };

  return (
    <nav className='navbar' style={{ width: '100%' }}>
      <ul>
        <li>
          <Link to='/'>Inicio</Link>
        </li>
        <li>
          <Link to='/autos'>Autos</Link>
        </li>
        <li>
          <Link to='/servicios'>Servicios</Link>
        </li>
        <li>
          <Link to='/contacto'>Contacto</Link>
        </li>
        {!isAuthenticated && (
          <li>
            <Link to='/login'>Login</Link>
          </li>
        )}
        {!isAuthenticated && (
          <li>
            <Link to='/register'>Registro</Link>
          </li>
        )}
        {isAuthenticated && (
          <li>
            <span className='logout-link' onClick={handleLogout}>
              Cerrar Sesión
            </span>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default NavBar;
