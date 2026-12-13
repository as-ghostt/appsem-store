import { Link } from "react-router-dom";
import LegalPage from "../components/LegalPage";
import { openConsentSettings } from "../services/consent";
import { HOSTING_PROVIDER, SUPPORT_EMAIL, SUPPORT_EMAIL_HREF } from "../config/site";

const STORAGE_ROWS = [
  {
    name: "appsem_consent_v1",
    type: "LocalStorage",
    purpose: "Guardar tu decisión sobre cookies para no volver a preguntarte en cada visita.",
    duration: "Hasta que borres los datos del sitio",
    category: "Necesaria"
  },
  {
    name: "appsem_store_client_id",
    type: "LocalStorage",
    purpose:
      "Identificador aleatorio que impide registrar dos veces el mismo «me gusta» o la misma valoración desde el mismo dispositivo.",
    duration: "Hasta que borres los datos del sitio",
    category: "Necesaria"
  },
  {
    name: "__cf_bm y cf_clearance",
    type: "Cookies",
    purpose:
      "Verificación técnica de que la visita no es automatizada. Las establece la infraestructura de Cloudflare.",
    duration: "30 minutos / hasta 1 año",
    category: "Necesaria (seguridad)"
  }
];

const ANALYTICS_ROWS = [
  {
    name: "_ga",
    type: "Cookie de Google",
    purpose: "Distinguir usuarios de forma agregada para medir visitas.",
    duration: "Hasta 2 años",
    category: "Analítica"
  },
  {
    name: "_ga_GSFHP78TM0",
    type: "Cookie de Google",
    purpose: "Mantener el estado de la sesión de medición de Firebase Analytics.",
    duration: "Hasta 2 años",
    category: "Analítica"
  }
];

function CookieTable({ rows }) {
  return (
    <div className="legal-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Tipo</th>
            <th scope="col">Para qué sirve</th>
            <th scope="col">Duración</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <td>
                <code>{row.name}</code>
                <span className="legal-table-tag">{row.category}</span>
              </td>
              <td>{row.type}</td>
              <td>{row.purpose}</td>
              <td>{row.duration}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Cookies() {
  return (
    <LegalPage
      title="Política de cookies"
      description="Qué almacenamiento usa Appsem Store, para qué sirve, cuánto dura y cómo aceptar o rechazar la analítica."
      path="/cookies"
    >
      <section>
        <h2>1. Qué son las cookies y tecnologías similares</h2>
        <p>
          Las cookies son pequeños archivos que un sitio guarda en tu navegador. También usamos
          almacenamiento local (<code>localStorage</code>), que cumple funciones parecidas y no se
          envía automáticamente en cada petición. Esta política explica qué usamos en Appsem Store,
          para qué y durante cuánto tiempo.
        </p>
      </section>

      <section>
        <h2>2. Consentimiento y cómo cambiarlo</h2>
        <p>
          Solo usamos tecnologías necesarias para que la tienda funcione antes de que decidas. La
          analítica permanece <strong>desactivada</strong> hasta que la aceptas expresamente.
          Rechazarla no te impide ver fichas, valorar, comentar ni descargar aplicaciones.
        </p>
        <p>
          Puedes revisar o cambiar tu decisión en cualquier momento; el cambio se aplica de
          inmediato.
        </p>
        <button type="button" className="cookie-inline-button" onClick={openConsentSettings}>
          Abrir preferencias de cookies
        </button>
      </section>

      <section>
        <h2>3. Almacenamiento necesario</h2>
        <p>
          Es imprescindible para prestar el servicio que solicitas: recordar tu decisión de
          consentimiento, evitar votos duplicados y proteger el sitio frente a abuso automatizado.
          No requiere consentimiento porque sin ello la función no puede realizarse.
        </p>
        <CookieTable rows={STORAGE_ROWS} />
      </section>

      <section>
        <h2>4. Analítica (opcional)</h2>
        <p>
          Si aceptas esta categoría, cargamos Firebase Analytics de Google para medir visitas,
          páginas vistas, dispositivo y uso general del sitio. Sin tu permiso, el SDK no se descarga
          y no se envía ningún evento de medición.
        </p>
        <CookieTable rows={ANALYTICS_ROWS} />
        <p className="legal-note">
          Puedes retirar el consentimiento en cualquier momento desde el botón del apartado 2.
          También puedes eliminar las cookies de tu navegador; en ese caso se te volverá a preguntar.
        </p>
      </section>

      <section>
        <h2>5. Servicios de terceros</h2>
        <p>
          El sitio se aloja en {HOSTING_PROVIDER}. Cloudflare puede establecer cookies técnicas
          propias para equilibrar la carga, aplicar medidas de seguridad y verificar que las
          peticiones no son automatizadas. La base de datos del catálogo y las métricas se alojan en
          Google Firebase.
        </p>
        <p>
          Los enlaces a Google Play, al sitio del desarrollador o a páginas de aplicaciones te llevan
          a sitios con sus propias políticas; al salir de Appsem Store dejan de aplicarse estas
          reglas.
        </p>
      </section>

      <section>
        <h2>6. Publicidad</h2>
        <p>
          Actualmente Appsem Store <strong>no ejecuta scripts publicitarios</strong>. El archivo
          <code>/ads.txt</code> está preparado para una futura integración con Google AdSense. Si se
          activa publicidad personalizada, se solicitará el consentimiento correspondiente antes de
          cargar cualquier anuncio y esta política se actualizará para detallar las cookies
          publicitarias.
        </p>
      </section>

      <section>
        <h2>7. Cómo borrar las cookies desde el navegador</h2>
        <ul>
          <li><strong>Chrome:</strong> Configuración → Privacidad y seguridad → Borrar datos de navegación.</li>
          <li><strong>Firefox:</strong> Ajustes → Privacidad y seguridad → Cookies y datos del sitio.</li>
          <li><strong>Safari:</strong> Ajustes → Safari → Borrar historial y datos del sitio.</li>
          <li><strong>Edge:</strong> Configuración → Privacidad, búsqueda y servicios → Borrar datos.</li>
        </ul>
        <p>
          Recuerda que al borrar el almacenamiento también se elimina tu decisión de consentimiento:
          la próxima visita te preguntaremos de nuevo.
        </p>
      </section>

      <section>
        <h2>8. Cambios y contacto</h2>
        <p>
          Si añadimos nuevas tecnologías, actualizaremos esta página y, cuando la ley lo exija,
          pediremos tu consentimiento antes de activarlas. Para consultas sobre cookies escribe a{" "}
          <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a> o revisa la{" "}
          <Link to="/privacy">política de privacidad</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
