import { Link } from "react-router-dom";
import LegalPage, { LegalIdentity } from "../components/LegalPage";
import { SUPPORT_EMAIL, SUPPORT_EMAIL_HREF } from "../config/site";

export default function Terms() {
  return (
    <LegalPage
      title="Términos y condiciones"
      description="Condiciones de uso de Appsem Store: acceso, contenido de usuarios, descargas, responsabilidad y ley aplicable."
      path="/terms"
    >
      <section>
        <h2>1. Identificación del prestador</h2>
        <LegalIdentity />
      </section>

      <section>
        <h2>2. Objeto y aceptación</h2>
        <p>
          Appsem Store es un sitio informativo que publica fichas de aplicaciones Android
          desarrolladas por AppsMart Technology: descripción, capturas, requisitos técnicos,
          valoraciones, comentarios y enlaces oficiales de descarga. Algunas fichas ofrecen además
          descarga directa del archivo APK alojado por el desarrollador. No vendemos aplicaciones ni
          gestionamos pagos dentro de este sitio.
        </p>
        <p>
          Al navegar por la tienda, valorar, comentar o descargar una aplicación aceptas estos
          términos. Si no estás de acuerdo, debes abstenerte de usar el sitio.
        </p>
      </section>

      <section>
        <h2>3. Acceso y uso permitido</h2>
        <p>
          El acceso es gratuito y no requiere registro. Puedes consultar el catálogo, compartir
          fichas y descargar las aplicaciones en los enlaces oficiales. Te comprometes a usar el
          sitio conforme a la ley, a estos términos y a las condiciones de las plataformas de
          terceros que intervengan.
        </p>
      </section>

      <section>
        <h2>4. Conductas prohibidas</h2>
        <ul>
          <li>Publicar comentarios falsos, difamatorios, discriminatorios, obscenos o ilícitos.</li>
          <li>Suplantar la identidad de otra persona, desarrollador o marca.</li>
          <li>Incluir datos personales de terceros, contraseñas, códigos o información sensible.</li>
          <li>Difundir enlaces maliciosos, spam, publicidad no solicitada o contenido engañoso.</li>
          <li>
            Automatizar valoraciones, «me gusta» o descargas para alterar las estadísticas públicas.
          </li>
          <li>
            Intentar acceder sin autorización a sistemas, datos o cuentas, o interferir en el
            funcionamiento del sitio.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Contenido que envías</h2>
        <p>
          Conservas la titularidad de los comentarios que escribes. Al enviarlos, nos concedes una
          licencia no exclusiva, gratuita y mundial para mostrarlos, moderarlos, reproducirlos en la
          ficha de la aplicación y retirarlos cuando incumplan estos términos. Declaras que el
          contenido es tuyo o que cuentas con autorización para publicarlo.
        </p>
        <p>
          El nombre que indicas se publica junto al comentario y es visible para cualquier persona.
          No incluyas en el comentario datos que no quieras hacer públicos.
        </p>
      </section>

      <section>
        <h2>6. Moderación y retirada de contenido</h2>
        <p>
          Los comentarios se revisan antes de publicarse. Podemos rechazar, editar superficialmente
          o eliminar cualquier contenido que incumpla estos términos, sin obligación de notificar
          previamente. También podemos retirar fichas de aplicaciones por decisión del desarrollador,
          por seguridad o por requerimiento legal.
        </p>
        <p>
          Si consideras que un contenido vulnera tus derechos, escríbenos con el enlace y una
          explicación. Ver el apartado de{" "}
          <Link to="/seguridad">seguridad y reporte de vulnerabilidades</Link>.
        </p>
      </section>

      <section>
        <h2>7. Propiedad intelectual y marcas de terceros</h2>
        <p>
          El diseño, los textos propios, el logotipo y el código de Appsem Store pertenecen a su
          titular. Las capturas, iconos y descripciones de cada aplicación pertenecen a sus
          respectivos desarrolladores y se publican con su autorización o con fines informativos.
        </p>
        <p>
          Android, Google Play y Google son marcas de Google LLC. Appsem Store es una tienda
          independiente y no está patrocinada ni respaldada por Google.
        </p>
      </section>

      <section>
        <h2>8. Descargas, enlaces externos y verificación</h2>
        <p>
          Los botones de descarga dirigen a Google Play o a un archivo publicado por el
          desarrollador. Cuando la ficha indica un tamaño, una versión y una huella SHA-256, puedes
          usarlos para comprobar la integridad del archivo antes de instalarlo. La instalación y el
          uso de cada aplicación se rigen por sus propios términos y política de privacidad.
        </p>
        <p>
          No controlamos las plataformas externas ni los archivos alojados fuera de este sitio y no
          respondemos por sus contenidos, disponibilidad o prácticas.
        </p>
      </section>

      <section>
        <h2>9. Gratuidad y publicidad</h2>
        <p>
          Appsem Store es gratuito. El sitio puede mostrar publicidad o utilizar enlaces de
          afiliación para financiar su mantenimiento; en tal caso se identificará de forma razonable
          y se respetarán tus preferencias de cookies. Las compras dentro de las aplicaciones se
          realizan en las plataformas correspondientes y no se tramitan en este sitio.
        </p>
      </section>

      <section>
        <h2>10. Disponibilidad y cambios</h2>
        <p>
          Procuramos mantener el sitio disponible, pero no garantizamos un funcionamiento
          ininterrumpido ni libre de errores. Podemos modificar, suspender o retirar funciones y
          fichas, y actualizar estos términos cuando sea necesario. La versión vigente es la
          publicada en esta página.
        </p>
      </section>

      <section>
        <h2>11. Limitación de responsabilidad</h2>
        <p>
          En la medida permitida por la ley, no respondemos por daños indirectos, lucro cesante,
          pérdida de datos del dispositivo ni perjuicios derivados del uso de aplicaciones de
          terceros descargadas desde enlaces externos. Nada en estos términos excluye los derechos
          que la normativa de protección al consumidor reconoce de forma imperativa.
        </p>
      </section>

      <section>
        <h2>12. Menores de edad</h2>
        <p>
          El sitio no está dirigido a menores de 14 años. Si eres menor, utiliza la tienda con la
          supervisión de tu madre, padre o tutor. Algunas aplicaciones pueden tener restricciones de
          edad propias.
        </p>
      </section>

      <section>
        <h2>13. Consultas y sugerencias</h2>
        <p>
          Las consultas, sugerencias o inconformidades sobre el servicio se atienden por correo en{" "}
          <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a>. Indica el asunto «Consulta» y los datos
          necesarios para entender el caso.
        </p>
      </section>

      <section>
        <h2>14. Ley aplicable y jurisdicción</h2>
        <p>
          Estos términos se rigen por la legislación de la República del Perú. Para cualquier
          controversia, las partes se someten a los juzgados y tribunales de Lima, sin perjuicio de
          los derechos que asisten a los consumidores ante el Instituto Nacional de Defensa de la
          Competencia y de la Protección de la Propiedad Intelectual (INDECOPI).
        </p>
      </section>

      <section>
        <h2>15. Contacto</h2>
        <p>
          Para consultas sobre estos términos escribe a{" "}
          <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a> o utiliza la página de{" "}
          <Link to="/contact">contacto y soporte</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
