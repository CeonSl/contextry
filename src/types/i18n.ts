export type Translations = {
  lang: string;
  meta: {
    title: string;
    description: string;
  };
  nav: {
    backToHome: string;
    health: string;
  };
  landing: {
    badge: string;
    heroTitle: string;
    heroTitleAccent: string;
    heroSubtitle: string;
    loginButton: string;
    learnMore: string;
    questionText: string;
    answerText: string;
    answerText_bold: string;
    answerText_2: string;
    featuresTitle: string;
    featuresSubtitle: string;
    features: {
      rag: { title: string; desc: string };
      gemini: { title: string; desc: string };
      cache: { title: string; desc: string };
      roles: { title: string; desc: string };
      files: { title: string; desc: string };
      projects: { title: string; desc: string };
    };
    howTitle: string;
    howSteps: Array<{ step: string; title: string; desc: string }>;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
    footer: string;
  };
  health: {
    eyebrow: string;
    title: string;
    subtitle: string;
    engineName: string;
    cardDescription: string;
    servicesLabel: string;
    statusOperational: string;
    statusDegraded: string;
    lastSync: string;
    refresh: string;
    syncing: string;
    evaluating: string;
    serviceNames: {
      database: string;
      storage: string;
      ai_model: string;
    };
  };
  auth: {
    processingLogin: string;
    loginSuccessful: string;
    loginFailed: string;
  };
};
