const translations = {
  es: {
    pageTitle: "V-Runner Club",
    toggleLabel: "Switch to English",
    toggleFlag: "🇺🇸",
    eyebrow: "Carreras virtuales con medalla",
    heroTitle: "Corre donde estés. Celebra tu meta con V-Runner Club.",
    heroCopy:
      "Elige tu carrera, completa la distancia a tu ritmo y recibe una medalla para recordar tu logro.",
    primaryCta: "Inscribirme ahora",
    messengerCta: "Mensaje",
    facebookCta: "Ver Facebook",
    stepOneTitle: "Regístrate",
    stepOneCopy: "Completa el formulario oficial y aparta tu lugar en la próxima carrera virtual.",
    stepTwoTitle: "Corre tu distancia",
    stepTwoCopy: "Haz tu ruta en exterior, caminadora o donde prefieras, a tu propio horario.",
    stepThreeTitle: "Recibe tu medalla",
    stepThreeCopy: "Comparte tu logro y conserva una medalla que represente tu esfuerzo.",
    communityEyebrow: "Comunidad virtual",
    communityTitle: "Una carrera flexible para sumar kilómetros con motivación.",
    communityCopy:
      "V-Runner Club está hecho para corredores que quieren una meta clara, una experiencia sencilla y una recompensa física al terminar.",
    signupEyebrow: "Carreras disponibles",
    signupTitle: "Elige tu carrera",
    signupCopy:
      "Desliza la galería, selecciona una carrera disponible y completa tu registro en nuestro sitio.",
    availableRace: "Disponible ahora",
    sonorenseTitle: "Sonorense 5K",
    sonorenseCopy:
      "Corre 5K donde estés y celebra tu meta con la medalla Orgullo Sonorense 2026.",
    sonorenseAlt: "Medalla de la carrera Sonorense 5K",
    cardCta: "Inscribirme",
    futureStatus: "Próximamente",
    futureTitle: "Más carreras en camino",
    futureCopy:
      "Nuevos retos virtuales y medallas se anunciarán pronto. Esta opción todavía no está disponible.",
    futureCta: "No disponible",
    footer: "V-Runner Club · Virtual Running Events",
  },
  en: {
    pageTitle: "V-Runner Club",
    toggleLabel: "Cambiar a español",
    toggleFlag: "🇲🇽",
    eyebrow: "Virtual runs with finisher medals",
    heroTitle: "Run wherever you are. Celebrate your finish with V-Runner Club.",
    heroCopy:
      "Choose your run, complete the distance at your pace, and receive a medal that marks the achievement.",
    primaryCta: "Sign up now",
    messengerCta: "Message",
    facebookCta: "View Facebook",
    stepOneTitle: "Register",
    stepOneCopy: "Complete the official form and reserve your spot in the next virtual run.",
    stepTwoTitle: "Run your distance",
    stepTwoCopy: "Finish outdoors, on a treadmill, or wherever works for you, on your own schedule.",
    stepThreeTitle: "Receive your medal",
    stepThreeCopy: "Share your finish and keep a medal that represents the effort you put in.",
    communityEyebrow: "Virtual community",
    communityTitle: "A flexible run that keeps your miles moving.",
    communityCopy:
      "V-Runner Club is made for runners who want a clear goal, a simple experience, and a physical reward at the finish.",
    signupEyebrow: "Available races",
    signupTitle: "Choose your race",
    signupCopy:
      "Swipe through the gallery, choose an available race, and complete registration on our site.",
    availableRace: "Available now",
    sonorenseTitle: "Sonorense 5K",
    sonorenseCopy:
      "Run 5K wherever you are and celebrate your finish with the Orgullo Sonorense 2026 medal.",
    sonorenseAlt: "Sonorense 5K race medal",
    cardCta: "Sign up",
    futureStatus: "Coming soon",
    futureTitle: "More races on the way",
    futureCopy:
      "New virtual challenges and medals will be announced soon. This option is not available yet.",
    futureCta: "Unavailable",
    footer: "V-Runner Club · Virtual Running Events",
  },
};

const toggle = document.querySelector("[data-language-toggle]");
const nodes = document.querySelectorAll("[data-i18n]");
const altNodes = document.querySelectorAll("[data-i18n-alt]");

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

const savedLanguage = localStorage.getItem("vRunnerLanguage");
applyLanguage(savedLanguage === "en" ? "en" : "es");

toggle.addEventListener("click", () => {
  const nextLanguage = document.documentElement.lang === "es" ? "en" : "es";
  applyLanguage(nextLanguage);
});
