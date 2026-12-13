import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Copy, Mail, Printer, RotateCcw } from "lucide-react";
import LegalPage, { LegalOwnerDetails } from "../components/LegalPage";
import {
  CLAIM_RESPONSE_DAYS,
  LEGAL_OWNER,
  LEGAL_TAX_ID,
  SUPPORT_EMAIL,
  SUPPORT_EMAIL_HREF
} from "../config/site";

const EMPTY_FORM = {
  name: "",
  documentType: "DNI",
  documentNumber: "",
  address: "",
  phone: "",
  email: "",
  kind: "reclamo",
  subject: "",
  amount: "",
  detail: "",
  request: ""
};

const DOCUMENT_TYPES = ["DNI", "Carné de extranjería", "Pasaporte", "RUC"];

function makeReference() {
  const now = new Date();
  const stamp = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("");

  let suffix = "";

  try {
    const bytes = new Uint8Array(3);
    window.crypto.getRandomValues(bytes);
    suffix = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase();
  } catch {
    suffix = Math.random().toString(16).slice(2, 8).toUpperCase();
  }

  return `AR-${stamp}-${suffix}`;
}

function formatDate(date) {
  return new Intl.DateTimeFormat("es-PE", {
    dateStyle: "long",
    timeStyle: "short"
  }).format(date);
}

function validate(form) {
  const errors = [];

  if (form.name.trim().length < 3) errors.push("Escribe tu nombre completo.");
  if (form.documentNumber.trim().length < 5) errors.push("Indica el número de tu documento.");
  if (form.address.trim().length < 6) errors.push("Indica tu domicilio completo.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
    errors.push("Indica un correo electrónico válido para recibir la respuesta.");
  }
  if (form.subject.trim().length < 4) errors.push("Indica el bien o servicio sobre el que reclamas.");
  if (form.detail.trim().length < 30) {
    errors.push("Describe el reclamo con al menos 30 caracteres.");
  }
  if (form.request.trim().length < 10) errors.push("Indica qué solución concreta solicitas.");

  return errors;
}

function buildReceiptText(receipt) {
  const { data } = receipt;
  const provider = LEGAL_TAX_ID ? `${LEGAL_OWNER} (RUC ${LEGAL_TAX_ID})` : LEGAL_OWNER;
  const kindLabel = data.kind === "queja" ? "Queja" : "Reclamo";

  return [
    "HOJA DE RECLAMACIÓN VIRTUAL — APPSEM STORE",
    `Código de constancia: ${receipt.reference}`,
    `Fecha de registro: ${formatDate(receipt.createdAt)}`,
    "",
    `PROVEEDOR: ${provider} — Perú`,
    `RECLAMANTE: ${data.name}`,
    `DOCUMENTO: ${data.documentType} ${data.documentNumber}`,
    `DOMICILIO: ${data.address}`,
    `TELÉFONO: ${data.phone || "No indicado"}`,
    `CORREO: ${data.email}`,
    "",
    `TIPO: ${kindLabel}`,
    `BIEN O SERVICIO: ${data.subject}`,
    `MONTO RECLAMADO: ${data.amount || "No aplica"}`,
    "",
    "DETALLE DEL RECLAMO:",
    data.detail,
    "",
    "PEDIDO CONCRETO:",
    data.request,
    "",
    "Declaro que la información proporcionada es veraz y que acepto el tratamiento de",
    "mis datos para la atención de este reclamo conforme a la política de privacidad",
    "de Appsem Store.",
    "",
    `Plazo máximo de respuesta: ${CLAIM_RESPONSE_DAYS} días calendario.`
  ].join("\n");
}

export default function Claims() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState([]);
  const [receipt, setReceipt] = useState(null);
  const [copied, setCopied] = useState(false);
  const receiptRef = useRef(null);

  useEffect(() => {
    if (!receipt) return;
    receiptRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setCopied(false);
  }, [receipt]);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const found = validate(form);
    if (!accepted) found.push("Debes declarar que la información es veraz y aceptar la política de privacidad.");

    if (found.length) {
      setErrors(found);
      setReceipt(null);
      return;
    }

    setErrors([]);
    setReceipt({ reference: makeReference(), createdAt: new Date(), data: { ...form } });
  }

  function handleReset() {
    setForm(EMPTY_FORM);
    setAccepted(false);
    setErrors([]);
    setReceipt(null);
    setCopied(false);
  }

  async function handleCopy() {
    if (!receipt) return;

    try {
      await navigator.clipboard.writeText(buildReceiptText(receipt));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const receiptText = receipt ? buildReceiptText(receipt) : "";
  const mailtoHref = receipt
    ? `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
        `Reclamo ${receipt.reference} — ${receipt.data.subject}`
      )}&body=${encodeURIComponent(receiptText)}`
    : "";

  return (
    <LegalPage
      title="Libro de Reclamaciones"
      description="Presenta un reclamo o una queja sobre Appsem Store. Constancia inmediata con código y respuesta en un máximo de 30 días calendario."
      path="/libro-de-reclamaciones"
      eyebrow="Atención al consumidor"
    >
      <section>
        <h2>1. Antes de empezar</h2>
        <p>
          Este Libro de Reclamaciones virtual está disponible de forma permanente, conforme al
          Código de Protección y Defensa del Consumidor. Sirve para dejar constancia de una
          disconformidad con el servicio (<strong>reclamo</strong>) o de un malestar con la atención
          recibida (<strong>queja</strong>).
        </p>
        <div className="legal-callout">
          <strong>No es un canal de soporte técnico.</strong> Para problemas con una aplicación,
          usa la página de <Link to="/contact">contacto y soporte</Link>; para vulnerabilidades, la{" "}
          <Link to="/seguridad">política de seguridad</Link>.
        </div>
        <p>
          El formulario prepara tu hoja de reclamación y genera un código de constancia. El registro
          queda formalizado cuando envías el correo a{" "}
          <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a> con ese código. No almacenamos los datos
          del formulario en el sitio: se envían desde tu propio correo.
        </p>
      </section>

      <section>
        <h2>2. Identificación del proveedor</h2>
        <LegalOwnerDetails />
      </section>

      <section>
        <h2>3. Hoja de reclamación</h2>

        {errors.length ? (
          <div className="form-alert" role="alert">
            <strong>Revisa estos puntos antes de continuar:</strong>
            <ul>
              {errors.map((error) => <li key={error}>{error}</li>)}
            </ul>
          </div>
        ) : null}

        <form className="claim-form" onSubmit={handleSubmit} noValidate>
          <div className="claim-grid">
            <label>
              Nombre y apellidos *
              <input
                autoComplete="name"
                maxLength={120}
                onChange={(event) => update("name", event.target.value)}
                required
                type="text"
                value={form.name}
              />
            </label>

            <label>
              Tipo de documento *
              <select
                onChange={(event) => update("documentType", event.target.value)}
                value={form.documentType}
              >
                {DOCUMENT_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
            </label>

            <label>
              Número de documento *
              <input
                maxLength={20}
                onChange={(event) => update("documentNumber", event.target.value)}
                required
                type="text"
                value={form.documentNumber}
              />
            </label>

            <label>
              Correo electrónico *
              <input
                autoComplete="email"
                maxLength={120}
                onChange={(event) => update("email", event.target.value)}
                required
                type="email"
                value={form.email}
              />
            </label>

            <label className="claim-grid-wide">
              Domicilio *
              <input
                autoComplete="street-address"
                maxLength={160}
                onChange={(event) => update("address", event.target.value)}
                required
                type="text"
                value={form.address}
              />
            </label>

            <label>
              Teléfono (opcional)
              <input
                autoComplete="tel"
                maxLength={30}
                onChange={(event) => update("phone", event.target.value)}
                type="tel"
                value={form.phone}
              />
            </label>

            <label>
              Tipo de solicitud *
              <select
                onChange={(event) => update("kind", event.target.value)}
                value={form.kind}
              >
                <option value="reclamo">Reclamo (disconformidad con el servicio)</option>
                <option value="queja">Queja (malestar con la atención)</option>
              </select>
            </label>

            <label className="claim-grid-wide">
              Bien o servicio reclamado *
              <input
                maxLength={120}
                onChange={(event) => update("subject", event.target.value)}
                placeholder="Ej.: Appsem Store, ficha de una aplicación, descarga"
                required
                type="text"
                value={form.subject}
              />
            </label>

            <label>
              Monto reclamado (opcional)
              <input
                maxLength={40}
                onChange={(event) => update("amount", event.target.value)}
                placeholder="S/ 0.00"
                type="text"
                value={form.amount}
              />
            </label>

            <label className="claim-grid-wide">
              Detalle del reclamo *
              <textarea
                maxLength={1500}
                onChange={(event) => update("detail", event.target.value)}
                placeholder="Describe qué ocurrió, cuándo y con qué ficha o servicio."
                required
                rows={6}
                value={form.detail}
              />
            </label>

            <label className="claim-grid-wide">
              Pedido concreto *
              <textarea
                maxLength={800}
                onChange={(event) => update("request", event.target.value)}
                placeholder="Indica qué solución esperas de nosotros."
                required
                rows={3}
                value={form.request}
              />
            </label>
          </div>

          <label className="claim-check">
            <input
              checked={accepted}
              onChange={(event) => setAccepted(event.target.checked)}
              type="checkbox"
            />
            <span>
              Declaro que la información es veraz y acepto el tratamiento de mis datos para atender
              este reclamo conforme a la <Link to="/privacy">política de privacidad</Link>. *
            </span>
          </label>

          <div className="claim-actions">
            <button className="primary-button" type="submit">Generar constancia</button>
            <button className="cookie-button cookie-button-ghost" onClick={handleReset} type="button">
              <RotateCcw size={16} aria-hidden="true" /> Limpiar
            </button>
          </div>
        </form>
      </section>

      {receipt ? (
        <section className="claim-receipt" ref={receiptRef} aria-live="polite">
          <h2>4. Constancia de registro</h2>
          <p className="claim-receipt-status">
            <CheckCircle2 size={20} aria-hidden="true" /> Hoja generada. Envíala a nuestro correo
            para que quede registrada.
          </p>

          <div className="claim-receipt-code">
            <span>Código de constancia</span>
            <strong>{receipt.reference}</strong>
            <span>Registrado el {formatDate(receipt.createdAt)}</span>
          </div>

          <pre className="claim-receipt-body">{receiptText}</pre>

          <div className="claim-receipt-actions">
            <a className="primary-button" href={mailtoHref}>
              <Mail size={18} aria-hidden="true" /> Enviar por correo
            </a>
            <button className="cookie-button cookie-button-outline" onClick={() => window.print()} type="button">
              <Printer size={18} aria-hidden="true" /> Imprimir o guardar PDF
            </button>
            <button className="cookie-button cookie-button-ghost" onClick={handleCopy} type="button">
              <Copy size={18} aria-hidden="true" /> {copied ? "Texto copiado" : "Copiar texto"}
            </button>
            <button className="cookie-button cookie-button-ghost" onClick={handleReset} type="button">
              <RotateCcw size={18} aria-hidden="true" /> Nuevo reclamo
            </button>
          </div>
        </section>
      ) : null}

      <section>
        <h2>5. Qué ocurre después</h2>
        <ul>
          <li>
            Recibirás respuesta en un plazo máximo de <strong>{CLAIM_RESPONSE_DAYS} días
            calendario</strong> contados desde el registro del reclamo.
          </li>
          <li>
            Puedes hacer seguimiento escribiendo a <a href={SUPPORT_EMAIL_HREF}>{SUPPORT_EMAIL}</a>{" "}
            e indicando el código de constancia.
          </li>
          <li>
            La formulación del reclamo no te impide acudir a otras vías de solución de controversias
            ni presentar una denuncia ante INDECOPI.
          </li>
          <li>
            Si el reclamo se refiere a una aplicación concreta, revisa también la documentación
            legal de esa aplicación enlazada desde su ficha.
          </li>
        </ul>
      </section>
    </LegalPage>
  );
}
