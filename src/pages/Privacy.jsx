import { Link } from "react-router-dom";
import LegalPage, { LegalOwnerDetails } from "../components/LegalPage";
import { SUPPORT_EMAIL, SUPPORT_EMAIL_HREF } from "../config/site";

export default function Privacy() {
  return (
    <LegalPage
      title="Política de privacidad"
      description="Cómo Appsem Store trata los datos de quienes visitan la tienda, valoran, comentan o descargan aplicaciones."
      path="/privacy"
    >
      <section>
        <h2>1. Responsable del tratamiento</h2>
        <LegalOwnerDetails />
        <p>
          El responsable del tratamiento de los datos descritos en esta política es el titular de
          Appsem Store. Para cualquier consulta, solicitud o reclamo relacionado con datos
          personales puedes escribir a <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a>.
        </p>
        <p>
          Esta política cubre exclusivamente el sitio web de Appsem Store. Cada aplicación publicada
          tiene su propia política de privacidad, enlazada desde su ficha, porque trata datos
          distintos (cuentas, archivos locales, publicidad o compras dentro de la app).
        </p>
      </section>

      <section>
        <h2>2. Qué datos tratamos</h2>

        <h3>2.1. Interacciones con las fichas</h3>
        <p>
          Cuando das «me gusta», valoras con estrellas o inicias una descarga, registramos la acción
          para mostrar estadísticas públicas. No necesitas crear una cuenta ni facilitar tu nombre.
          Para evitar votos duplicados, el navegador guarda un identificador técnico aleatorio
          (<code>appsem_store_client_id</code>); en el registro de métricas se almacena una versión
          transformada con una función criptográfica con clave secreta, no el identificador en claro.
          En los clics de descarga se guarda también el enlace de destino y la fecha.
        </p>

        <h3>2.2. Comentarios y valoraciones escritas</h3>
        <p>
          Si envías un comentario, tratamos el <strong>nombre visible</strong> que escribes, el texto
          del comentario, la fecha de envío y su estado de moderación. No pedimos correo electrónico
          ni teléfono en el formulario. El nombre y el comentario se publican una vez aprobados y
          quedan visibles para cualquier visitante.
        </p>

        <h3>2.3. Datos técnicos y de seguridad</h3>
        <p>
          Como cualquier sitio web, recibimos información técnica necesaria para servir las páginas
          y proteger el servicio: dirección IP, agente de usuario, fecha y hora de la solicitud,
          páginas visitadas y errores. La dirección IP se utiliza para aplicar límites de uso y
          detectar abuso; en la base de datos se conserva un <strong>hash con clave secreta</strong>,
          no la IP en claro. Cuando la verificación anti-bot está activa, Cloudflare Turnstile genera
          un token de un solo uso para confirmar que la interacción es humana.
        </p>

        <h3>2.4. Analítica (solo con consentimiento)</h3>
        <p>
          Si aceptas la categoría «analítica» en el aviso de cookies, cargamos Firebase Analytics
          (Google) para medir visitas, páginas vistas, dispositivo y uso general del sitio. Sin tu
          consentimiento ese SDK no se descarga y no se envía ningún evento de medición. Puedes
          retirar el permiso en cualquier momento desde la{" "}
          <Link to="/cookies">política de cookies</Link>.
        </p>

        <h3>2.5. Comunicaciones de soporte y reclamaciones</h3>
        <p>
          Si nos escribes por correo para pedir soporte, reportar un problema de seguridad o
          presentar un reclamo, tratamos tu dirección de correo, tu nombre si lo indicas y el
          contenido del mensaje, con la única finalidad de atenderte y mantener constancia de la
          conversación. Cuando usas el Libro de Reclamaciones, tratamos además tu documento de
          identidad y domicilio porque son datos exigidos por la normativa de protección al
          consumidor para identificar al reclamante y emitir respuesta.
        </p>
      </section>

      <section>
        <h2>3. Para qué usamos los datos y con qué base legal</h2>
        <ul>
          <li>
            <strong>Prestar el servicio solicitado:</strong> registrar valoraciones, comentarios y
            clics de descarga, y mostrar estadísticas agregadas. Base legal: tu consentimiento al
            enviar la interacción y la ejecución del servicio que pides.
          </li>
          <li>
            <strong>Moderar contenido:</strong> revisar comentarios antes de publicarlos y retirar
            spam, suplantación o contenido ilícito. Base legal: consentimiento y protección de los
            derechos de la tienda y de terceros.
          </li>
          <li>
            <strong>Seguridad y prevención de abuso:</strong> límites de uso, verificación anti-bot y
            registro de errores. Base legal: interés legítimo en mantener el servicio disponible e
            íntegro, conforme a la normativa aplicable.
          </li>
          <li>
            <strong>Analítica:</strong> entender qué contenidos resultan útiles. Base legal:
            consentimiento, revocable en cualquier momento.
          </li>
          <li>
            <strong>Atención de soporte y reclamaciones:</strong> responder consultas y cumplir el
            plazo legal de respuesta. Base legal: consentimiento y obligaciones legales de consumo y
            protección de datos.
          </li>
        </ul>
        <p>No utilizamos tus datos para elaborar perfiles publicitarios ni los vendemos.</p>
      </section>

      <section>
        <h2>4. Cookies y almacenamiento local</h2>
        <p>
          Usamos almacenamiento local del navegador para recordar tu decisión sobre cookies y para
          evitar valoraciones duplicadas. La analítica permanece desactivada hasta que la aceptas.
          El detalle de cada tecnología, su finalidad y su duración está en la{" "}
          <Link to="/cookies">política de cookies</Link>.
        </p>
      </section>

      <section>
        <h2>5. Cuánto tiempo conservamos los datos</h2>
        <ul>
          <li>
            <strong>Comentarios:</strong> mientras la ficha permanezca publicada o hasta que
            solicites su supresión.
          </li>
          <li>
            <strong>Métricas de interacción:</strong> los eventos identificados se conservan mientras
            sean necesarios para la estadística y la prevención de abuso; las cifras agregadas
            (contadores públicos) pueden mantenerse de forma indefinida porque ya no identifican a
            nadie.
          </li>
          <li>
            <strong>Hashes de límites de uso:</strong> un máximo de 30 días.
          </li>
          <li>
            <strong>Analítica:</strong> hasta 14 meses desde la visita, según la configuración de
            retención de Google Analytics.
          </li>
          <li>
            <strong>Correos de soporte y reclamaciones:</strong> hasta 12 meses después de cerrada la
            incidencia, salvo que la ley exija conservarlos más tiempo.
          </li>
        </ul>
      </section>

      <section>
        <h2>6. Quién puede acceder a los datos</h2>
        <p>
          No cedemos datos personales a terceros con fines comerciales. Para operar el sitio
          utilizamos proveedores tecnológicos que actúan como encargados del tratamiento:
        </p>
        <ul>
          <li>
            <strong>Google (Firebase):</strong> alojamiento de la base de datos del catálogo, las
            valoraciones, los comentarios y, solo con consentimiento, la analítica.
          </li>
          <li>
            <strong>Cloudflare:</strong> alojamiento del sitio, protección del tráfico y verificación
            anti-bot Turnstile.
          </li>
        </ul>
        <p>
          También podemos comunicar datos cuando exista una obligación legal, un requerimiento de
          autoridad competente o sea necesario para defender derechos ante una reclamación.
        </p>
      </section>

      <section>
        <h2>7. Transferencias internacionales</h2>
        <p>
          Los proveedores indicados pueden almacenar y procesar información en servidores situados
          fuera de Perú, principalmente en Estados Unidos y la Unión Europea. Estas transferencias se
          amparan en las garantías contractuales que dichos proveedores ofrecen para el tratamiento
          de datos personales.
        </p>
      </section>

      <section>
        <h2>8. Seguridad</h2>
        <p>
          Aplicamos medidas técnicas y organizativas razonables: cifrado en tránsito mediante HTTPS,
          cabeceras de seguridad, reglas de acceso restrictivas en la base de datos, límites de uso
          por IP, verificación anti-bot y seudonimización de identificadores. Ningún sistema es
          infalible: si detectamos una brecha que afecte a datos personales, la evaluaremos y
          notificaremos a las personas afectadas y a la autoridad cuando corresponda.
        </p>
      </section>

      <section>
        <h2>9. Menores de edad</h2>
        <p>
          Appsem Store no está dirigida a menores de 14 años y no solicita deliberadamente sus datos.
          Si eres madre, padre o tutor y crees que un menor nos envió datos personales, escríbenos y
          los eliminaremos. Algunas aplicaciones del catálogo pueden tener su propia clasificación por
          edad y restricciones adicionales.
        </p>
      </section>

      <section>
        <h2>10. Tus derechos</h2>
        <p>
          Puedes ejercer los derechos de acceso, rectificación, cancelación o supresión, oposición y
          portabilidad sobre tus datos personales. Para hacerlo, escribe a{" "}
          <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a> indicando el derecho que ejercitas y un
          medio de contacto. Podemos pedirte información adicional para verificar tu identidad y
          localizar los datos.
        </p>
        <p>
          Atenderemos la solicitud en el plazo legal aplicable. Si consideras que no hemos atendido
          correctamente tu solicitud, puedes presentar una reclamación ante la Autoridad Nacional de
          Protección de Datos Personales del Perú, dependiente del Ministerio de Justicia y Derechos
          Humanos. Si resides en la Unión Europea, puedes acudir a la autoridad de control de tu
          país.
        </p>
      </section>

      <section>
        <h2>11. Eliminación de datos</h2>
        <p>
          Puedes borrar el identificador técnico y tus preferencias eliminando los datos del sitio
          desde la configuración de tu navegador. Para eliminar un comentario publicado o los correos
          de soporte, escríbenos con el asunto «Eliminación de datos» indicando el enlace de la ficha
          y el comentario. Los datos propios de cada aplicación Android se eliminan según la política
          y los controles de esa app.
        </p>
      </section>

      <section>
        <h2>12. Cambios en esta política</h2>
        <p>
          Podemos actualizar este documento cuando cambien las funciones, los proveedores o la
          normativa aplicable. La versión y la fecha del encabezado identifican la edición vigente y
          los cambios relevantes se anunciarán en la tienda.
        </p>
      </section>
    </LegalPage>
  );
}
