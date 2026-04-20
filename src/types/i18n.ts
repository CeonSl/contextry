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
};
