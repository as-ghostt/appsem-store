import { Link } from "react-router-dom";
import { openConsentSettings } from "../services/consent";
import {
  DEVELOPER_WEBSITE,
  LEGAL_OWNER,
  SUPPORT_EMAIL,
  SUPPORT_EMAIL_HREF
} from "../config/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h3>Appsem Store</h3>
          <p>
            Tienda oficial de{" "}
            <a href={DEVELOPER_WEBSITE} target="_blank" rel="noopener noreferrer">
              {LEGAL_OWNER}
            </a>
          </p>
          <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a>
          <p className="footer-brand-note">
            {LEGAL_OWNER} · Perú
          </p>
        </div>

        <nav className="footer-links" aria-label="Enlaces de la tienda">
          <strong className="footer-links-title">Tienda</strong>
          <Link to="/">Inicio</Link>
          <Link to="/about">Sobre Appsem Store</Link>
          <Link to="/contact">Contacto y soporte</Link>
          <Link to="/seguridad">Seguridad</Link>
        </nav>

        <nav className="footer-links" aria-label="Documentos legales">
          <strong className="footer-links-title">Legal</strong>
          <Link to="/aviso-legal">Aviso legal</Link>
          <Link to="/privacy">Política de privacidad</Link>
          <Link to="/cookies">Política de cookies</Link>
          <Link to="/terms">Términos y condiciones</Link>
          <Link to="/libro-de-reclamaciones">Libro de Reclamaciones</Link>
          <button type="button" className="footer-consent-button" onClick={openConsentSettings}>
            Preferencias de cookies
          </button>
        </nav>
      </div>
      <div className="container footer-bottom">
        © {new Date().getFullYear()} {LEGAL_OWNER} · Appsem Store · Perú. Todos los derechos
        reservados.
      </div>
    </footer>
  );
}
