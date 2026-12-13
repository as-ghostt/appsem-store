import { Link } from "react-router-dom";
import LegalPage from "../components/LegalPage";
import { SUPPORT_EMAIL, SUPPORT_EMAIL_HREF, SUPPORT_RESPONSE_TIME } from "../config/site";

export default function Security() {
  return (
    <LegalPage
      title="Seguridad y vulnerabilidades"
      description="Cómo reportar una vulnerabilidad en Appsem Store, qué incluimos en el alcance y qué plazos de respuesta ofrecemos."
      path="/seguridad"
      eyebrow="Seguridad"
    >
      <section>
        <h2>1. Nuestro compromiso</h2>
        <p>
          Nos tomamos en serio la seguridad del sitio, de las métricas y de los archivos que
          publicamos. Si eres investigador de seguridad o simplemente detectaste un fallo, agradecemos
          que nos lo comuniques de forma privada antes de hacerlo público. Este documento explica
          cómo hacerlo y qué puedes esperar de nosotros.
        </p>
      </section>

      <section>
        <h2>2. Qué está dentro del alcance</h2>
        <ul>
          <li>El dominio público de Appsem Store y sus rutas legales e institucionales.</li>
          <li>El endpoint de interacciones <code>/api/interaction</code> y su lógica de validación.</li>
          <li>Las reglas de acceso a la base de datos Firestore que sirve el catálogo.</li>
          <li>Los enlaces de descarga y la verificación de integridad de los archivos publicados.</li>
          <li>Problemas de seguridad en las páginas legales estáticas de cada aplicación.</li>
        </ul>
      </section>

      <section>
        <h2>3. Qué queda fuera</h2>
        <ul>
          <li>Ataques de denegación de servicio, fuerza bruta o escaneo masivo automatizado.</li>
          <li>Ingeniería social, phishing o acceso físico a dispositivos de terceros.</li>
          <li>Vulnerabilidades en dependencias de terceros sin impacto demostrable en el sitio.</li>
          <li>Reportes generados exclusivamente por herramientas automáticas sin verificación.</li>
          <li>Pruebas sobre cuentas, datos o sistemas que no sean titularidad del responsable.</li>
        </ul>
      </section>

      <section>
        <h2>4. Cómo reportar</h2>
        <p>
          Escribe a <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a> con el asunto{" "}
          <strong>«Reporte de seguridad»</strong>. Incluye, cuando sea posible:
        </p>
        <ul>
          <li>Descripción del problema y del impacto que puede tener.</li>
          <li>Pasos concretos para reproducirlo.</li>
          <li>URL, parámetros y evidencias (capturas o registro), sin datos de terceros.</li>
          <li>Versión del navegador o del sistema y fecha de la prueba.</li>
          <li>Cómo quieres que te atribuyamos el hallazgo, si lo deseas.</li>
        </ul>
        <p>
          No publiques el detalle en comentarios ni en redes sociales antes de que lo hayamos
          revisado.
        </p>
      </section>

      <section>
        <h2>5. Qué puedes esperar</h2>
        <ul>
          <li>Acuse de recibo y valoración inicial en un plazo habitual de {SUPPORT_RESPONSE_TIME}.</li>
          <li>Comunicación del estado del reporte y de las medidas adoptadas.</li>
          <li>
            Divulgación coordinada: si el reporte es válido, acordaremos contigo un plazo razonable
            para publicar los detalles después de corregir el problema.
          </li>
          <li>
            No emprender acciones legales por investigaciones realizadas de buena fe, dentro del
            alcance de este documento y sin afectar a terceros ni la disponibilidad del servicio.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Recomendaciones generales para usuarios</h2>
        <p>
          Verifica siempre la huella SHA-256 cuando la ficha la incluya, descarga las aplicaciones
          solo desde los enlaces oficiales y mantén tu dispositivo actualizado. No compartas
          contraseñas, códigos de verificación ni datos personales en los comentarios.
        </p>
      </section>

      <section>
        <h2>7. Información para investigadores</h2>
        <p>
          Publicamos un archivo <a href="/.well-known/security.txt">security.txt</a> con el contacto
          de seguridad y la fecha de caducidad del documento, conforme a la práctica habitual.
        </p>
        <p>
          Para asuntos de privacidad y protección de datos, revisa la{" "}
          <Link to="/privacy">política de privacidad</Link>; para reclamaciones de consumo, el{" "}
          <Link to="/libro-de-reclamaciones">Libro de Reclamaciones</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
