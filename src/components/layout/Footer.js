import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-text">
          © {new Date().getFullYear()} E-Commerce. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
