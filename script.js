const root = document.documentElement;
const body = document.body;
const header = document.querySelector('[data-header]');
const navToggle = document.querySelector('[data-nav-toggle]');
const mobileNav = document.querySelector('[data-mobile-nav]');
const themeToggle = document.querySelector('[data-theme-toggle]');
const languageToggle = document.querySelector('[data-language-toggle]');
const languageLabel = document.querySelector('[data-language-label]');
const themeMeta = document.querySelector('meta[name="theme-color"]');

const storage = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch {}
  }
};

const translations = {
  en: {
    skip: 'Skip to content', navServices: 'Services', navWork: 'Work', navProcess: 'Process', navTeam: 'Team', consultation: 'Book a consultation',
    heroEyebrow: 'Independent digital studio in Malta', heroTitle: 'Websites and automation built to move business forward.', heroLead: 'We turn ambitious ideas into focused digital products, measurable marketing systems and dependable automation.', seeWork: 'See our work',
    proof1Title: 'Direct ownership', proof1Text: 'Speak with the people doing the work.', proof2Title: 'Lean delivery', proof2Text: 'Launch the smallest reliable version first.', proof3Title: 'Measured decisions', proof3Text: 'Build around useful signals, not guesswork.',
    servicesEyebrow: 'What we deliver', servicesTitle: 'Choose the outcome, not a long list of services.', service1Title: 'Launch a digital product', service1Text: 'Strategy, interface design and development for websites, portals and web applications.', service2Title: 'Build measurable demand', service2Text: 'Landing journeys, content systems and tracking that connect attention to action.', service3Title: 'Remove repetitive work', service3Text: 'Practical automation connecting forms, inboxes, spreadsheets and reports.',
    workEyebrow: 'Current work', workTitle: 'Products being shaped in the open.', workText: 'These are active concepts and builds. We show their stage clearly rather than presenting unfinished work as client results.',
    processEyebrow: 'How we work', processTitle: 'A visible path from idea to release.', processText: 'Every engagement has clear decisions, working previews and a defined next step.', process1Title: 'Frame', process1Text: 'Define the audience, problem, scope and success signals.', process2Title: 'Shape', process2Text: 'Prototype the journey and remove uncertainty before the full build.', process3Title: 'Build', process3Text: 'Deliver in reviewable stages with performance and accessibility built in.', process4Title: 'Launch', process4Text: 'Release, measure and decide what deserves the next investment.',
    teamEyebrow: 'The studio', teamTitle: 'Small team. Direct ownership. Clear decisions.', teamText: 'WIBR combines product thinking, design, development and growth systems in one focused studio. You work directly with the people planning and building the outcome.',
    ctaEyebrow: 'Start with clarity', ctaTitle: 'Bring the idea. Leave with a clearer next step.', ctaText: 'Tell us what you are trying to improve and we will respond with the most practical route forward.'
  },
  mt: {
    skip: 'Aqbez g\u0127all-kontenut', navServices: 'Servizzi', navWork: 'Xog\u0127ol', navProcess: 'Pro\u010bess', navTeam: 'Tim', consultation: 'Ibbukkja konsultazzjoni',
    heroEyebrow: 'Studio di\u0121itali indipendenti f\u2019Malta', heroTitle: 'Websajts u awtomazzjoni mibnija biex imexxu n-negozju \u2019l quddiem.', heroLead: 'Nibdlu ideat ambizzju\u017ci fi prodotti di\u0121itali ffukati, sistemi ta\u2019 marketing li jitkejlu u awtomazzjoni affidabbli.', seeWork: 'Ara x-xog\u0127ol tag\u0127na',
    proof1Title: 'Responsabbilt\u00e0 diretta', proof1Text: 'Tkellem man-nies li jag\u0127mlu x-xog\u0127ol.', proof2Title: 'Twassil effi\u010bjenti', proof2Text: 'Nedew l-i\u017cg\u0127ar ver\u017cjoni affidabbli l-ewwel.', proof3Title: 'De\u010bi\u017cjonijiet imkejla', proof3Text: 'Nibnu fuq sinjali utli, mhux fuq suppo\u017cizzjonijiet.',
    servicesEyebrow: 'Dak li nwasslu', servicesTitle: 'Ag\u0127\u017cel ir-ri\u017cultat, mhux lista twila ta\u2019 servizzi.', service1Title: 'Nedew prodott di\u0121itali', service1Text: 'Strate\u0121ija, disinn tal-interface u \u017cvilupp g\u0127al websajts, portals u web apps.', service2Title: 'Ibni domanda li titkejjel', service2Text: 'Landing journeys, sistemi ta\u2019 kontenut u tracking li jorbtu l-attenzjoni mal-azzjoni.', service3Title: 'Ne\u0127\u0127i xog\u0127ol ripetittiv', service3Text: 'Awtomazzjoni prattika li tg\u0127aqqad forms, inboxes, spreadsheets u rapporti.',
    workEyebrow: 'Xog\u0127ol attwali', workTitle: 'Prodotti li qed jie\u0127du forma fil-miftu\u0127.', workText: 'Dawn huma kun\u010betti u builds attivi. Nuru l-istadju tag\u0127hom b\u2019mod \u010bar.',
    processEyebrow: 'Kif na\u0127dmu', processTitle: 'Triq vi\u017cibbli mill-idea sat-tnedija.', processText: 'Kull pro\u0121ett g\u0127andu de\u010bi\u017cjonijiet \u010bari, previews li ja\u0127dmu u pass li jmiss definit.', process1Title: 'Nifformulaw', process1Text: 'Niddefinixxu l-udjenza, il-problema, l-iskop u s-sinjali ta\u2019 su\u010b\u010bess.', process2Title: 'Nag\u0127tu forma', process2Text: 'Nipprototipaw il-vja\u0121\u0121 u nne\u0127\u0127u l-in\u010bertezza qabel il-build s\u0127i\u0127.', process3Title: 'Nibnu', process3Text: 'Inwasslu fi stadji li jistg\u0127u ji\u0121u riveduti, b\u2019performance u a\u010b\u010bessibbilt\u00e0 integrati.', process4Title: 'Inniedu', process4Text: 'Inniedu, nkejlu u nidde\u010biedu x\u2019jist\u0127oqqlu l-investiment li jmiss.',
    teamEyebrow: 'L-istudio', teamTitle: 'Tim \u017cg\u0127ir. Responsabbilt\u00e0 diretta. De\u010bi\u017cjonijiet \u010bari.', teamText: 'WIBR jg\u0127aqqad product thinking, disinn, \u017cvilupp u growth systems fi studio wie\u0127ed iffukat.',
    ctaEyebrow: 'Ibda bi\u010b-\u010barezza', ctaTitle: '\u0120ib l-idea. Itlaq b\u2019pass li jmiss aktar \u010bar.', ctaText: 'G\u0127idilna x\u2019qed tipprova ttejjeb u nirrispondu bl-aktar triq prattika \u2019l quddiem.'
  }
};

function applyTheme(theme) {
  root.dataset.theme = theme;
  storage.set('wibrTheme', theme);
  if (themeMeta) themeMeta.content = theme === 'dark' ? '#11110f' : '#f5f3ee';
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
    const themeIcon = themeToggle.querySelector('span');
    if (themeIcon) themeIcon.textContent = theme === 'dark' ? '\u2600' : '\u263e';
  }
}

function setLanguage(language) {
  const dictionary = translations[language] || translations.en;
  root.lang = language;
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const value = dictionary[node.dataset.i18n];
    if (value) node.textContent = value;
  });
  if (languageLabel) languageLabel.textContent = language.toUpperCase();
  storage.set('wibrLanguage', language);
}

const savedTheme = storage.get('wibrTheme');
const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
applyTheme(savedTheme || preferredTheme);
setLanguage(storage.get('wibrLanguage') || 'en');

themeToggle?.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
languageToggle?.addEventListener('click', () => setLanguage(root.lang === 'en' ? 'mt' : 'en'));

function closeMenu() {
  if (!mobileNav || !navToggle) return;
  mobileNav.classList.remove('is-open');
  navToggle.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open menu');
  body.classList.remove('nav-open');
}

navToggle?.addEventListener('click', () => {
  const open = !mobileNav.classList.contains('is-open');
  mobileNav.classList.toggle('is-open', open);
  navToggle.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  body.classList.toggle('nav-open', open);
});
mobileNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

function updateHeader() { header?.classList.toggle('is-scrolled', window.scrollY > 8 || location.pathname.endsWith('booking.html')); }
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const form = document.querySelector('[data-booking-form]');
const formStatus = document.querySelector('[data-form-success]');
if (form && formStatus) {
  const redirect = form.querySelector('input[name="_next"]');
  const submitButton = form.querySelector('[data-submit-button]');
  if (redirect && location.protocol.startsWith('http')) redirect.value = new URL('booking.html?submitted=1', location.href).href;

  if (new URLSearchParams(location.search).get('submitted') === '1') {
    formStatus.hidden = false;
    formStatus.textContent = 'Thank you. Your consultation request has been sent.';
  }

  form.addEventListener('submit', (event) => {
    const email = form.querySelector('input[type="email"]');
    const required = [...form.querySelectorAll('[required]')];
    const missing = required.find((field) => field.type === 'checkbox' ? !field.checked : !field.value.trim());
    if (missing || !email.validity.valid) {
      event.preventDefault();
      formStatus.hidden = false;
      formStatus.textContent = 'Please complete all required fields and check the email address.';
      (missing || email).focus();
      return;
    }
    if (submitButton) submitButton.disabled = true;
    formStatus.hidden = false;
    formStatus.textContent = 'Sending your consultation request...';
  });
}
