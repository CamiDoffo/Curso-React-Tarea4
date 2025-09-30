import React from 'react'
import Tarjeta from './components/Tarjeta/Tarjeta.jsx';
import './app.css'

function App() {
  return (
    <div>
      <h1>Tarjetas de presentación</h1>
      <div id='div-tarjetas'>
        <Tarjeta
          imagen="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"
          nombre="Carolina"
          profesion="Actriz"
          descripcion="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque suscipit lectus quis metus faucibus aliquam. Vivamus ut nulla vel neque tincidunt varius."
        ></Tarjeta>
        <Tarjeta
          imagen="https://images.pexels.com/photos/2340978/pexels-photo-2340978.jpeg"
          nombre="David"
          profesion="Futbolista"
          descripcion="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque suscipit lectus quis metus faucibus aliquam. Vivamus ut nulla vel neque tincidunt varius."
        ></Tarjeta>
        <Tarjeta
          imagen="https://images.pexels.com/photos/2589650/pexels-photo-2589650.jpeg"
          nombre="Juan"
          profesion="Cantante"
          descripcion="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque suscipit lectus quis metus faucibus aliquam. Vivamus ut nulla vel neque tincidunt varius."
        ></Tarjeta>
        <Tarjeta
          imagen="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg"
          nombre="Andrea"
          profesion="Artista"
          descripcion="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque suscipit lectus quis metus faucibus aliquam. Vivamus ut nulla vel neque tincidunt varius."
        ></Tarjeta>
      </div>
    </div>
  )
}

export default App
