//import React from 'react'

import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>

        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/Contacto">Contacto</NavLink>

    </nav>
  );
}

export default Navbar
