import React from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import { AuthProvider } from './Components/AuthContext';
import Autos from './Components/Autos';
import Home from './Components/Home';
import Login from './Components/Login';
import NavBar from './Components/NavBar';
import Prueba from './Components/Prueba';
import Register from './Components/Register';
import Servicios from './Components/Servicios';
import Simulacion from './Components/Simulacion';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className='container'>
          <NavBar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='/autos' element={<Autos />} />
            <Route path='/servicios' element={<Servicios />} />
            <Route path='/Prueba' element={<Prueba />} />
            <Route path='/Simulacion' element={<Simulacion />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
