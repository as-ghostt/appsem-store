import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CookieConsent from "./components/CookieConsent";
import Home from "./pages/Home";
import AppDetails from "./pages/AppDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Cookies from "./pages/Cookies";
import Terms from "./pages/Terms";
import LegalNotice from "./pages/LegalNotice";
import Claims from "./pages/Claims";
import Security from "./pages/Security";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <div className="app-shell">
        <Header />
        <div className="site-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/app/:slug" element={<AppDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/cookies" element={<Cookies />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/aviso-legal" element={<LegalNotice />} />
            <Route path="/libro-de-reclamaciones" element={<Claims />} />
            <Route path="/seguridad" element={<Security />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Footer />
      </div>
      <CookieConsent />
    </>
  );
}
