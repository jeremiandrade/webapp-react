
// MILESTONE 2

// Creiamo un layout di base per la nostra applicazione ed impostiamo le rotte per le diverse pagine.
// Creiamo 2 pagine:
// La home, in cui mostreremo la lista dei film
// La pagina di dettaglio di un singolo film

// MILESTONE 3

// Configuriamo l’app di backend (repo webapp-express) a ricevere chiamate dalla nostra applicazione React, installando e impostando il middleware CORS
// Proviamo quindi ad effettuare una chiamata Ajax dalla home del progetto React, per ottenere la lista dei libri

// MILESTONE 4

// In ultimo, effettuiamo una chiamata AJAX dalla pagina di dettaglio per ottenere il dettaglio di un singolo film, comprese le sue recensioni

import { BrowserRouter, Routes, Route } from "react-router-dom"
import AppHeader from "./assets/components/AppHeader"
import AppMain from "./assets/components/AppMain"
import AppFooter from "./assets/components/AppFooter"
import HomePage from "../pages/HomePage"
import AboutPage from "../pages/AboutPage"
function App() {




  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />




        </Routes>

      </BrowserRouter>

    </>
  )
}

export default App
