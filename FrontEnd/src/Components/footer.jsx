// Footer.js
import React from 'react';
import './footer.css'; // Asegúrate de tener un archivo CSS para los estilos

function Footer() {
  return (
    <footer className='footer'>
      <div className='footer-content'>
        <div className='footer-section about'>
          <h2>About Us</h2>
          <p>Información sobre tu empresa o sitio web.</p>
        </div>
        <div className='footer-section links'>
          <h2>Quick Links</h2>
          <ul>
            <li>
              <a href='#'>Home</a>
            </li>
            <li>
              <a href='#'>About</a>
            </li>
            <li>
              <a href='#'>Services</a>
            </li>
            <li>
              <a href='#'>Contact</a>
            </li>
          </ul>
        </div>
        <div className='footer-section contact'>
          <h2>Contact Us</h2>
          <p>Email: info@example.com</p>
          <p>Phone: 123-456-7890</p>
        </div>
      </div>
      <div className='footer-bottom'>&copy; 2024 YourWebsite.com | Designed by You</div>
    </footer>
  );
}

export default Footer;
