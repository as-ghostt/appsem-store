import { Link } from "react-router-dom";
import LegalPage, { LegalOwnerDetails } from "../components/LegalPage";
import { SUPPORT_EMAIL, SUPPORT_EMAIL_HREF } from "../config/site";

export default function LegalNotice() {
  return (
    <LegalPage
      title="Aviso legal"
      description="Identificación del titular de Appsem Store, condiciones de acceso, propiedad intelectual y responsabilidad sobre los contenidos."
      path="/aviso-legal"
    >
      <section>
        <h2>1. Datos del titular</h2>
        <LegalOwnerDetails />
        <p>
          Appsem Store es la tienda pública de aplicaciones de{" "}
          <a href="https://appsmart-technology.vercel.app" target="_blank" rel="noopener noreferrer">
            AppsMart Technology
          </a>
          . El nombre comercial identifica la actividad del desarrollador; no sustituye los datos de
          identificación formal que puedan exigirse por ley, que se facilitan por escrito cuando
          corresponde.
        </p>
      </section>

      <section>
        <h2>2. Objeto del sitio</h2>
        <p>
          Este sitio publica información sobre aplicaciones Android desarrolladas por el titular:
          descripciones, capturas, requisitos técnicos, políticas, enlaces de descarga y espacios de
          valoración y comentarios. La información tiene finalidad informativa y no constituye una
          oferta de venta de aplicaciones ni de servicios.
        </p>
      </section>

      <section>
        <h2>3. Acceso y uso</h2>
        <p>
          El acceso es libre y gratuito. La persona usuaria se compromete a utilizar el sitio
          conforme a la ley, la moral y el orden público, y a no realizar actividades que puedan
          dañar, inutilizar o sobrecargar el servicio. Las condiciones detalladas de uso están en los{" "}
          <Link to="/terms">términos y condiciones</Link>.
        </p>
      </section>

      <section>
        <h2>4. Propiedad intelectual e industrial</h2>
        <p>
          El diseño, los textos propios, el logotipo, la estructura de navegación y el código de
          Appsem Store son titularidad de su propietario y están protegidos por la normativa de
          propiedad intelectual. Queda prohibida su reproducción total o parcial sin autorización
          escrita, salvo citas breves con mención de la fuente.
        </p>
        <p>
          Los nombres, iconos, capturas y descripciones de cada aplicación pertenecen a sus
          respectivos titulares y se publican para identificarlas. Android, Google Play y Google son
          marcas de Google LLC; este sitio es independiente y no está patrocinado por Google.
        </p>
      </section>

      <section>
        <h2>5. Contenidos de terceros e información publicada</h2>
        <p>
          Parte de la información de las fichas procede de los desarrolladores y de los propios
          archivos de las aplicaciones. La información se ofrece con la mejor diligencia posible,
          pero puede quedar desactualizada: la versión y los requisitos definitivos son los que
          figuren en la plataforma de descarga correspondiente.
        </p>
        <p>
          Los enlaces externos se facilitan para comodidad de la persona usuaria. No controlamos ni
          respondemos por el contenido, disponibilidad o prácticas de sitios de terceros.
        </p>
      </section>

      <section>
        <h2>6. Disponibilidad y responsabilidad</h2>
        <p>
          Procuramos mantener el sitio operativo, pero no garantizamos la ausencia de interrupciones,
          errores o fallos de seguridad. En la medida permitida por la ley, no respondemos por daños
          derivados del uso del sitio o de las aplicaciones de terceros, salvo dolo o negligencia
          grave. Nada en este aviso limita los derechos que la normativa de protección al consumidor
          reconoce de forma imperativa.
        </p>
      </section>

      <section>
        <h2>7. Protección de datos y cookies</h2>
        <p>
          El tratamiento de datos personales se describe en la{" "}
          <Link to="/privacy">política de privacidad</Link> y el uso de almacenamiento en la{" "}
          <Link to="/cookies">política de cookies</Link>. Para ejercer tus derechos escribe a{" "}
          <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a>.
        </p>
      </section>

      <section>
        <h2>8. Retirada de contenidos y reportes</h2>
        <p>
          Si eres titular de derechos y consideras que un contenido publicado te perjudica, o si
          detectas un error, un enlace roto o un problema de seguridad, escríbenos indicando el
          enlace exacto y el motivo. Atenderemos la solicitud con la mayor brevedad. Para
          vulnerabilidades, revisa la <Link to="/seguridad">política de seguridad</Link>.
        </p>
      </section>

      <section>
        <h2>9. Ley aplicable y jurisdicción</h2>
        <p>
          Este aviso se rige por la legislación de la República del Perú. Cualquier controversia se
          someterá a los juzgados y tribunales de Lima, sin perjuicio de los derechos del consumidor
          ante INDECOPI y de las reclamaciones que puedan presentarse ante el{" "}
          <Link to="/libro-de-reclamaciones">Libro de Reclamaciones</Link>.
        </p>
      </section>

      <section>
        <h2>10. Contacto</h2>
        <p>
          Correo oficial: <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a>. También puedes usar la
          página de <Link to="/contact">contacto y soporte</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
