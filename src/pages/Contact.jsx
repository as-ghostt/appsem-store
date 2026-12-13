import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import {
  SUPPORT_EMAIL,
  SUPPORT_EMAIL_HREF,
  SUPPORT_RESPONSE_TIME,
  DEVELOPER_WEBSITE
} from "../config/site";

export default function Contact() {
  return (
    <main id="contenido" className="container legal-page">
      <Seo
        title="Contacto y soporte"
        description="Canales oficiales de contacto, soporte, reclamaciones y reporte de seguridad de Appsem Store."
        path="/contact"
      />
      <span className="eyebrow">Ayuda</span>
      <h1>Contacto y soporte</h1>
      <p>
        Para recibir una respuesta útil, indica el nombre de la aplicación, versión instalada,
        modelo del dispositivo, versión de Android y una descripción clara del problema.
      </p>

      <section>
        <h2>Soporte general</h2>
        <p>
          Correo oficial: <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a>
        </p>
        <p>Tiempo habitual de respuesta: {SUPPORT_RESPONSE_TIME}.</p>
        <a
          className="primary-button"
          href={`${SUPPORT_EMAIL_HREF}?subject=Soporte%20Appsem%20Store`}
        >
          Escribir a soporte
        </a>
      </section>

      <section>
        <h2>Reclamaciones y derechos del consumidor</h2>
        <p>
          Si tu solicitud es un reclamo o una queja sobre el servicio, usa el Libro de
          Reclamaciones: emite una constancia con código y se responde en un máximo de 30 días
          calendario.
        </p>
        <Link className="outline-button" to="/libro-de-reclamaciones">
          Ir al Libro de Reclamaciones
        </Link>
      </section>

      <section>
        <h2>Privacidad y datos personales</h2>
        <p>
          Para ejercer tus derechos de acceso, rectificación, supresión u oposición, escribe al
          mismo correo con el asunto <strong>«Protección de datos»</strong>. Revisa la{" "}
          <Link to="/privacy">política de privacidad</Link> y la{" "}
          <Link to="/cookies">política de cookies</Link>.
        </p>
      </section>

      <section>
        <h2>Seguridad y vulnerabilidades</h2>
        <p>
          No publiques contraseñas, códigos, documentos ni otros datos sensibles en los comentarios.
          Para reportar una vulnerabilidad, escribe al mismo correo con el asunto{" "}
          <strong>«Reporte de seguridad»</strong> y explica los pasos para reproducirla.
        </p>
        <a className="outline-button" href={`${SUPPORT_EMAIL_HREF}?subject=Reporte%20de%20seguridad`}>
          Reportar un problema de seguridad
        </a>
        <p>
          Consulta el alcance y los plazos en la <Link to="/seguridad">política de seguridad</Link>.
        </p>
      </section>

      <section>
        <h2>Sitio del desarrollador</h2>
        <a className="outline-button" href={DEVELOPER_WEBSITE} target="_blank" rel="noopener noreferrer">
          Visitar AppsMart Technology
        </a>
      </section>
    </main>
  );
}
