import { Link } from "react-router-dom";
import { ChevronRight, LifeBuoy } from "lucide-react";
import Seo from "./Seo";
import {
  LEGAL_COUNTRY,
  LEGAL_DOC_VERSION,
  LEGAL_OWNER,
  LEGAL_OWNER_DESCRIPTION,
  LEGAL_UPDATED,
  SUPPORT_EMAIL,
  SUPPORT_EMAIL_HREF
} from "../config/site";

export const LEGAL_DOC_LINKS = [
  { to: "/aviso-legal", label: "Aviso legal" },
  { to: "/privacy", label: "Privacidad" },
  { to: "/cookies", label: "Cookies" },
  { to: "/terms", label: "Términos" },
  { to: "/seguridad", label: "Seguridad" }
];

/**
 * Identificación del titular: nombre comercial, país y correo de contacto.
 * No se publican RUC ni domicilio: Google Play no los exige para publicar una
 * app y esta web no vende bienes ni servicios, solo informa y enlaza a Play.
 */
export function LegalIdentity() {
  return (
    <p>
      <strong>Titular:</strong> {LEGAL_OWNER}, {LEGAL_OWNER_DESCRIPTION}.{" "}
      <strong>País de operación:</strong> {LEGAL_COUNTRY}.{" "}
      <strong>Contacto:</strong> <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a>.
    </p>
  );
}

/**
 * Envoltorio común de los documentos legales.
 * Centraliza la navegación entre documentos, la versión, la fecha, el SEO y el
 * bloque de contacto para que todas las páginas legales sean coherentes.
 */
export default function LegalPage({
  title,
  description,
  path,
  eyebrow = "Legal",
  updated = LEGAL_UPDATED,
  noindex = false,
  children
}) {
  return (
    <main id="contenido" className="container legal-page">
      <Seo title={title} description={description} path={path} noindex={noindex} />

      <nav className="legal-doc-nav" aria-label="Documentos legales">
        {LEGAL_DOC_LINKS.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            aria-current={path === link.to ? "page" : undefined}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p className="legal-date">
        Versión {LEGAL_DOC_VERSION} · Última actualización: {updated}
      </p>

      {children}

      <aside className="legal-contact-card" aria-label="Contacto legal">
        <LifeBuoy size={22} aria-hidden="true" />
        <div>
          <h2>¿Dudas sobre este documento?</h2>
          <p>
            Escríbenos a <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a>. Respondemos consultas
            legales, de privacidad y de reclamaciones en horario laboral.
          </p>
        </div>
        <Link className="legal-contact-link" to="/contact">
          Contacto y soporte <ChevronRight size={16} aria-hidden="true" />
        </Link>
      </aside>
    </main>
  );
}
