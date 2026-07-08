
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppHeader from "../components/AppHeader";
import AppMain from "../components/AppMain";
import AppFooter from "../components/AppFooter";
import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import Layout from "../pages/layout";
import PageId from "../pages/pageId";
function App() {




  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />} >
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/moviesid/:id" element={<PageId />} />
          </Route>
        </Routes>

      </BrowserRouter>

    </>
  )
}

export default App
