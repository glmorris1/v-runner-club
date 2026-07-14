const SIGNUP_ENDPOINT = "";
const MAX_FILE_SIZE = 8 * 1024 * 1024;

const translations = {
  es: {
    pageTitle: "Sonorense 5K | V-Runner Club",
    toggleLabel: "Switch to English",
    toggleFlag: "🇺🇸",
    backLink: "Carreras disponibles",
    signupEyebrow: "Registro de carrera",
    title: "Sonorense 5K",
    intro:
      "Completa tus datos y sube tu comprobante de pago. Al enviar tu registro, lo agregaremos a la hoja de inscripciones de V-Runner Club.",
    medalAlt: "Medalla Orgullo Sonorense 2026",
    raceLabel: "Carrera seleccionada",
    raceName: "Orgullo Sonorense 5K 2026",
    raceSummary:
      "Carrera virtual de 5K con medalla conmemorativa. Corre donde estés y registra tus datos para apartar tu lugar.",
    fullName: "Nombre completo",
    age: "Edad",
    cityState: "Ciudad/Estado",
    email: "Correo electrónico",
    phone: "Teléfono",
    address: "Dirección completa para envío de la medalla",
    paymentProof: "Sube tu comprobante de pago",
    paymentHelp: "Imagen JPG, PNG o HEIC. Tamaño máximo recomendado: 8 MB.",
    submit: "Enviar inscripción",
    submitting: "Enviando...",
    missingEndpoint:
      "El formulario ya está listo, pero falta conectar el enlace de Google Apps Script para guardar inscripciones.",
    fileTooLarge: "El comprobante es muy grande. Sube una imagen de 8 MB o menos.",
    success: "Registro enviado. Gracias por inscribirte en Sonorense 5K.",
    error: "No pudimos enviar el registro. Inténtalo de nuevo o contáctanos por Facebook.",
    footer: "V-Runner Club · Virtual Running Events",
  },
  en: {
    pageTitle: "Sonorense 5K | V-Runner Club",
    toggleLabel: "Cambiar a español",
    toggleFlag: "🇲🇽",
    backLink: "Available races",
    signupEyebrow: "Race registration",
    title: "Sonorense 5K",
    intro:
      "Enter your details and upload your payment proof. When you submit, we will add your registration to the V-Runner Club signups sheet.",
    medalAlt: "Orgullo Sonorense 2026 medal",
    raceLabel: "Selected race",
    raceName: "Orgullo Sonorense 5K 2026",
    raceSummary:
      "A virtual 5K with a commemorative medal. Run wherever you are and register your details to reserve your spot.",
    fullName: "Full name",
    age: "Age",
    cityState: "City/State",
    email: "Email",
    phone: "Phone",
    address: "Full medal shipping address",
    paymentProof: "Upload your payment proof",
    paymentHelp: "JPG, PNG, or HEIC image. Recommended maximum size: 8 MB.",
    submit: "Submit registration",
    submitting: "Sending...",
    missingEndpoint:
      "The form is ready, but the Google Apps Script URL still needs to be connected before registrations can be saved.",
    fileTooLarge: "The payment proof is too large. Upload an image that is 8 MB or smaller.",
    success: "Registration sent. Thank you for signing up for Sonorense 5K.",
    error: "We could not send the registration. Try again or contact us on Facebook.",
    footer: "V-Runner Club · Virtual Running Events",
  },
};

const toggle = document.querySelector("[data-language-toggle]");
const nodes = document.querySelectorAll("[data-i18n]");
const altNodes = document.querySelectorAll("[data-i18n-alt]");
const form = document.querySelector("[data-registration-form]");
const statusNode = document.querySelector("[data-form-status]");
const submitButton = document.querySelector("[data-submit-button]");

function getLanguage() {
  return document.documentElement.lang === "en" ? "en" : "es";
}

function applyLanguage(language) {
  const copy = translations[language];
  document.documentElement.lang = language;
  document.title = copy.pageTitle;

  nodes.forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = copy[key];
  });

  altNodes.forEach((node) => {
    const key = node.dataset.i18nAlt;
    node.setAttribute("alt", copy[key]);
  });

  toggle.setAttribute("aria-label", copy.toggleLabel);
  toggle.querySelector("span").textContent = copy.toggleFlag;
  localStorage.setItem("vRunnerLanguage", language);
}

function setStatus(message, tone = "") {
  statusNode.textContent = message;
  statusNode.dataset.tone = tone;
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      resolve(result.split(",")[1] || "");
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const copy = translations[getLanguage()];
  const data = new FormData(form);
  const proof = data.get("paymentProof");

  if (!SIGNUP_ENDPOINT) {
    setStatus(copy.missingEndpoint, "error");
    return;
  }

  if (proof && proof.size > MAX_FILE_SIZE) {
    setStatus(copy.fileTooLarge, "error");
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = copy.submitting;
  setStatus(copy.submitting);

  try {
    const payload = new URLSearchParams();
    payload.set("race", data.get("race") || "");
    payload.set("fullName", data.get("fullName") || "");
    payload.set("age", data.get("age") || "");
    payload.set("cityState", data.get("cityState") || "");
    payload.set("email", data.get("email") || "");
    payload.set("phone", data.get("phone") || "");
    payload.set("address", data.get("address") || "");
    payload.set("website", data.get("website") || "");
    payload.set("userAgent", navigator.userAgent);

    if (proof) {
      payload.set("fileName", proof.name);
      payload.set("fileMime", proof.type || "application/octet-stream");
      payload.set("fileData", await fileToBase64(proof));
    }

    await fetch(SIGNUP_ENDPOINT, {
      method: "POST",
      mode: "no-cors",
      body: payload,
    });

    form.reset();
    setStatus(copy.success, "success");
  } catch (error) {
    setStatus(copy.error, "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = copy.submit;
  }
});

const savedLanguage = localStorage.getItem("vRunnerLanguage");
applyLanguage(savedLanguage === "en" ? "en" : "es");

toggle.addEventListener("click", () => {
  const nextLanguage = getLanguage() === "es" ? "en" : "es";
  applyLanguage(nextLanguage);
});
