import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import Seo from "../components/Seo";

export default function NotFound() {
  return (
    <main id="contenido" className="container page-pad">
      <Seo
        title="Página no encontrada"
        description="La página o aplicación solicitada no está disponible en Appsem Store."
        path="/404"
        noindex
      />
      <EmptyState title="Página no encontrada" message="La dirección no existe dentro de Appsem Store." />
      <Link className="primary-button inline-button" to="/">Volver al inicio</Link>
    </main>
  );
}
