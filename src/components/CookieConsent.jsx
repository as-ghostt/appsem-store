import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Cookie } from "lucide-react";
import { enableAnalytics } from "../firebase";
import {
  OPEN_CONSENT_EVENT,
  hasConsentDecision,
  purgeAnalyticsCookies,
  readConsent,
  saveConsent,
  subscribeToConsent
} from "../services/consent";

/**
 * Aviso de cookies con consentimiento previo.
 *
 * - Sin decisión guardada se muestra el aviso.
 * - Firebase Analytics solo se carga si el usuario acepta la categoría.
 * - "Solo esenciales" y "Rechazar" son igual de accesibles que "Aceptar todo".
 * - El footer y la política de cookies pueden reabrir el panel.
 */
export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [panel, setPanel] = useState("banner");
  const [analytics, setAnalytics] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    const stored = readConsent();
    setAnalytics(Boolean(stored?.analytics));

    if (!hasConsentDecision()) {
      setVisible(true);
    } else if (stored?.analytics) {
      enableAnalytics();
    }

    function handleOpen() {
      setAnalytics(Boolean(readConsent()?.analytics));
      setPanel("preferences");
      setVisible(true);
    }

    window.addEventListener(OPEN_CONSENT_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, handleOpen);
  }, []);

  useEffect(
    () =>
      subscribeToConsent((consent) => {
        if (consent?.analytics) enableAnalytics();
      }),
    []
  );

  useEffect(() => {
    if (!visible) return;

    const timer = window.setTimeout(() => {
      dialogRef.current?.focus();
    }, 60);

    return () => window.clearTimeout(timer);
  }, [visible, panel]);

  function applyConsent(nextAnalytics) {
    const previous = readConsent();

    saveConsent({ analytics: nextAnalytics });

    if (nextAnalytics) {
      enableAnalytics();
    } else if (previous?.analytics) {
      // Al retirar un consentimiento ya otorgado, gtag sigue activo en memoria:
      // se borran las cookies y se recarga para que el SDK deje de ejecutarse.
      purgeAnalyticsCookies();
      setAnalytics(false);
      setVisible(false);
      setPanel("banner");
      window.location.reload();
      return;
    }

    setAnalytics(nextAnalytics);
    setVisible(false);
    setPanel("banner");
  }

  if (!visible) return null;

  return (
    <div
      className="cookie-consent"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      ref={dialogRef}
      tabIndex={-1}
    >
      <div className="cookie-consent-inner">
        <div className="cookie-consent-copy">
          <h2 id="cookie-consent-title">
            <Cookie size={20} aria-hidden="true" /> Cookies y analítica
          </h2>
          <p id="cookie-consent-description">
            Usamos almacenamiento necesario para recordar tus valoraciones y evitar votos duplicados.
            Solo con tu permiso activamos Firebase Analytics para medir visitas. Puedes cambiar de
            opinión cuando quieras.{" "}
            <Link to="/cookies">Política de cookies</Link>.
          </p>
        </div>

        {panel === "banner" ? (
          <div className="cookie-consent-actions">
            <button type="button" className="cookie-button cookie-button-ghost" onClick={() => setPanel("preferences")}>
              Configurar
            </button>
            <button type="button" className="cookie-button cookie-button-outline" onClick={() => applyConsent(false)}>
              Solo esenciales
            </button>
            <button type="button" className="cookie-button cookie-button-primary" onClick={() => applyConsent(true)}>
              Aceptar todo
            </button>
          </div>
        ) : (
          <div className="cookie-consent-preferences">
            <div className="cookie-preference-row">
              <div>
                <strong>Necesarias</strong>
                <p>Imprescindibles para recordar tu decisión y registrar cada valoración una sola vez. Siempre activas.</p>
              </div>
              <span className="cookie-preference-fixed">Siempre activas</span>
            </div>

            <label className="cookie-preference-row" htmlFor="consent-analytics">
              <div>
                <strong>Analítica</strong>
                <p>Firebase Analytics mide visitas y uso general de forma agregada. Se carga solo si la aceptas.</p>
              </div>
              <input
                id="consent-analytics"
                type="checkbox"
                checked={analytics}
                onChange={(event) => setAnalytics(event.target.checked)}
              />
            </label>

            <div className="cookie-consent-actions">
              <button type="button" className="cookie-button cookie-button-ghost" onClick={() => setPanel("banner")}>
                Volver
              </button>
              <button type="button" className="cookie-button cookie-button-outline" onClick={() => applyConsent(false)}>
                Rechazar
              </button>
              <button type="button" className="cookie-button cookie-button-primary" onClick={() => applyConsent(analytics)}>
                Guardar preferencias
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
