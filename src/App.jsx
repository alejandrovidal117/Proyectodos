//import React from 'react'

import { Routes,Route } from 'react-router-dom';
import   Navbar   from './Components/Navbar';
import  Footer  from './Components/Footer';
import  Inicio  from './Pages/Inicio';
import  Contacto  from './Pages/Contacto';

export const App = () => {
  return (
    <>

      <Navbar/>

        <Routes>

            <Route path='/' element={<Inicio/>}/>
            <Route path='/Contacto' element={<Contacto/>}/>

        </Routes>

      <Footer/>

    </>
  )
}

export default App
