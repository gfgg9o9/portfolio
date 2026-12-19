export type CvLanguage = 'en' | 'fr';

export interface CvDocumentData {
  lang: CvLanguage;
  pdfPath: string;
  pdfFilename: string;
  mdPath: string;
  mdFilename: string;
  name: string;
  headline: string;
  location: string;
  availability: string;
  availabilityDetails: { label: string; value: string }[];
  labels: {
    availability: string;
    summary: string;
    skills: string;
    projects: string;
    experience: string;
    education: string;
    certifications: string;
    languages: string;
    atsBadge: string;
    downloadPdf: string;
    downloadMd: string;
    print: string;
  };
  summary: string;
  skills: { label: string; items: string }[];
  projects: { title: string; meta: string; bullets: string[] }[];
  experience: { role: string; period: string; bullets: string[] }[];
  education: { degree: string; status: string; school: string }[];
  certifications: string[];
  languages: string;
}

export const CV_DATA: Record<CvLanguage, CvDocumentData> = {
  en: {
    lang: 'en',
    pdfPath: '/Wassim_Nasr_CV_EN.pdf?v=3',
    pdfFilename: 'Wassim_Nasr_CV_EN.pdf',
    mdPath: '/Wassim_Nasr_CV_EN.md?v=3',
    mdFilename: 'Wassim_Nasr_CV_EN.md',
    name: 'Wassim Nasr',
    headline: 'Cybersecurity Engineering Student | Network Security | Infrastructure Security | SOC & SIEM',
    location: 'Tunisia',
    availability: 'Final-Year Engineering Internship (PFE) · Start: 15 January 2027 · 6 months preferred (4 months possible)',
    availabilityDetails: [
      { label: 'Position', value: 'Final-Year Engineering Internship (PFE)' },
      { label: 'Start Date', value: '15 January 2027' },
      { label: 'Preferred Duration', value: '6 months (4 months possible)' },
      {
        label: 'Preferred Fields',
        value:
          'Network Security, Infrastructure Security, Cybersecurity Engineering, Firewall and VPN Security, SOC/SIEM, and Security Automation.',
      },
      {
        label: 'Location',
        value:
          'On-site or hybrid in Tunisia; international remote opportunities where applicants based in Tunisia are eligible.',
      },
    ],
    labels: {
      availability: 'Internship Availability',
      summary: 'Professional Summary',
      skills: 'Technical Skills',
      projects: 'Selected Cybersecurity Projects',
      experience: 'Professional Experience',
      education: 'Education',
      certifications: 'Certifications',
      languages: 'Languages',
      atsBadge: 'ATS-friendly single-column A4 PDF',
      downloadPdf: 'Download EN PDF',
      downloadMd: 'Markdown (EN)',
      print: 'Print',
    },
    summary:
      'Final-year Cybersecurity Engineering student with a software development background and a strong focus on Network Security and Infrastructure Security. Hands-on experience designing and configuring secure network environments, working with FortiGate firewalls, site-to-site IPsec VPNs, centralized Syslog, Wazuh monitoring, Active Directory, and Windows Server. Developed practical cybersecurity labs and an independent Python-based SOAR analyst console integrating Wazuh alert collection, investigation workflows, audit trails, and VirusTotal IOC enrichment. Seeking a Final-Year Engineering Internship (PFE) starting 15 January 2027, preferably for 6 months (4 months also possible).',
    skills: [
      {
        label: 'Network Security & Infrastructure',
        items:
          'Network Security and Segmentation, FortiGate Firewall Configuration, Firewall Policies and Traffic Filtering, IPsec Site-to-Site VPN, Routing, TCP/IP and Network Troubleshooting, Active Directory, DNS and Group Policy, Windows Server and Linux, VMware and KVM/libvirt',
      },
      {
        label: 'SOC, SIEM & Security Monitoring',
        items:
          'Wazuh and Sysmon, Centralized Syslog Collection, Security Event Analysis, Security Alert Investigation, Incident Analysis and IOC Investigation, Atomic Red Team',
      },
      {
        label: 'Security Automation',
        items: 'Python Scripting, VirusTotal API and IOC Enrichment, Shuffle SOAR Workflows, Security Workflow Automation',
      },
      {
        label: 'Programming & Software Development',
        items:
          'Python, JavaScript, Java and SQL, React, Redux and Tailwind CSS, Node.js and Express.js, MERN Stack and Flutter, REST API Development',
      },
      {
        label: 'Databases & Tools',
        items: 'MongoDB, MySQL and SQLite, Docker and Git, Kali Linux',
      },
    ],
    projects: [
      {
        title: '1. Secure Network Infrastructure & Response Lab',
        meta: 'FortiGate · IPsec VPN · Syslog · Wazuh · Shuffle · VMware',
        bullets: [
          'Designed a multi-site network security architecture using virtual FortiGate firewalls.',
          'Configured site-to-site IPsec VPN connectivity.',
          'Implemented centralized Syslog collection and Wazuh monitoring.',
          'Prepared security automation workflows using Shuffle.',
          'Worked on network segmentation, firewall policies, centralized logging, and security visibility.',
        ],
      },
      {
        title: '2. SIEM & SOC Monitoring Home Lab',
        meta: 'Wazuh · Sysmon · Windows Server 2022 · Active Directory · FortiGate · Atomic Red Team',
        bullets: [
          'Built a security monitoring environment using Windows Server 2022 and virtualized infrastructure.',
          'Configured Active Directory Domain Services, DNS, and Group Policy.',
          'Integrated Sysmon and Wazuh agents for endpoint telemetry collection and monitoring.',
          'Integrated FortiGate firewall logs into centralized security monitoring.',
          'Used Atomic Red Team for controlled adversary simulation and security event observation.',
          'Practiced security event analysis across endpoint and network environments.',
        ],
      },
      {
        title: '3. Independent SOAR Analyst Console',
        meta: 'Python · SQLite · Wazuh · SSH · VirusTotal API',
        bullets: [
          'Independently developed a security operations console for investigating and managing Wazuh alerts.',
          'Implemented read-only SSH integration to retrieve Wazuh alert data.',
          'Built an alert queue supporting prioritization and analyst ownership.',
          'Implemented investigation, closure, and escalation workflows.',
          'Integrated analyst-triggered VirusTotal enrichment to support indicator of compromise (IOC) investigations.',
          'Added required investigation dispositions and an audit trail to improve traceability and accountability.',
        ],
      },
      {
        title: '4. Web Application Penetration Testing',
        meta: 'OWASP Juice Shop · Kali Linux · Web Application Security',
        bullets: [
          'Conducted a structured security assessment of the OWASP Juice Shop training application.',
          'Explored common web application security weaknesses and testing methodologies.',
          'Documented the assessment in a structured technical report.',
        ],
      },
      {
        title: '5. Full-Stack & Mobile Application Development',
        meta: 'React · Node.js · Express.js · MongoDB · Flutter',
        bullets: [
          'Developed web and mobile applications for different business requirements.',
          'Built frontend interfaces, backend services, APIs, and database integrations.',
          'Implemented administrative dashboards and application workflows.',
          'Applied software engineering practices to deliver functional application solutions.',
        ],
      },
    ],
    experience: [
      {
        role: 'Freelance Software Developer',
        period: '2021 – Present',
        bullets: [
          'Independently developed and delivered more than 15 software projects for individuals and businesses.',
          'Built full-stack web applications, mobile applications, backend services, and administrative dashboards.',
          'Designed and integrated REST APIs, databases, authentication systems, and application workflows.',
          'Translated client requirements into technical solutions and managed development, debugging, and delivery.',
          'Adapted to different technologies and technical challenges through independent research and continuous learning.',
        ],
      },
      {
        role: 'Full-Stack Developer Intern — SARtex',
        period: '2023 | 4 months',
        bullets: [
          'Contributed to full-stack application development during a professional internship.',
          'Worked on frontend and backend implementation.',
          'Participated in debugging, feature development, and technical problem-solving.',
        ],
      },
      {
        role: 'Full-Stack Developer Intern — SITEX',
        period: 'June – September 2021',
        bullets: [
          'Gained practical experience in software development within a professional environment.',
          'Contributed to application development and technical implementation.',
          'Worked with development technologies and tools to support application requirements.',
        ],
      },
      {
        role: 'Intern — TexPro',
        period: 'February – April 2020',
        bullets: [
          'Completed a professional internship at TexPro (February – April 2020).',
        ],
      },
    ],
    education: [
      {
        degree: 'Engineering Degree in Cybersecurity — Final Year',
        status: 'Current',
        school: 'EPI Digital School, Tunisia',
      },
      {
        degree: "Bachelor's Degree in Software Development",
        status: 'Completed',
        school: 'Higher Institution of Kebili, Tunisia',
      },
    ],
    certifications: [
      'AWS Certified Solutions Architect',
      'MongoDB Certified Developer',
      'Cisco Certification',
      'ISO 27001 Certification',
      'Azure Certification',
    ],
    languages: 'Arabic · French · English',
  },
  fr: {
    lang: 'fr',
    pdfPath: '/Wassim_Nasr_CV_FR.pdf?v=3',
    pdfFilename: 'Wassim_Nasr_CV_FR.pdf',
    mdPath: '/Wassim_Nasr_CV_FR.md?v=3',
    mdFilename: 'Wassim_Nasr_CV_FR.md',
    name: 'Wassim Nasr',
    headline: 'Étudiant Ingénieur Cybersécurité | Sécurité Réseau | Sécurité Infrastructure | SOC & SIEM',
    location: 'Tunisie',
    availability: 'Stage de fin d’études (PFE) · Début : 15 janvier 2027 · 6 mois de préférence (4 mois possibles)',
    availabilityDetails: [
      { label: 'Poste', value: 'Stage de fin d’études (PFE)' },
      { label: 'Date de début', value: '15 janvier 2027' },
      { label: 'Durée souhaitée', value: '6 mois (4 mois possibles)' },
      {
        label: 'Domaines visés',
        value:
          'Sécurité Réseau, Sécurité des Infrastructures, Ingénierie Cybersécurité, Sécurité Pare-feu et VPN, SOC/SIEM et Automatisation de la Sécurité.',
      },
      {
        label: 'Lieu',
        value:
          'Présentiel ou hybride en Tunisie ; opportunités internationales en télétravail ouvertes aux candidats basés en Tunisie.',
      },
    ],
    labels: {
      availability: 'Disponibilité de Stage',
      summary: 'Résumé Professionnel',
      skills: 'Compétences Techniques',
      projects: 'Projets Cybersécurité Sélectionnés',
      experience: 'Expérience Professionnelle',
      education: 'Formation',
      certifications: 'Certifications',
      languages: 'Langues',
      atsBadge: 'PDF A4 mono-colonne optimisé ATS',
      downloadPdf: 'Télécharger PDF FR',
      downloadMd: 'Markdown (FR)',
      print: 'Imprimer',
    },
    summary:
      'Étudiant en dernière année du cycle ingénieur en cybersécurité, issu du développement logiciel, fortement orienté Sécurité Réseau et Sécurité des Infrastructures. Expérience pratique dans la conception et la configuration d’environnements réseau sécurisés avec FortiGate, VPN IPsec site-à-site, Syslog centralisé, supervision Wazuh, Active Directory et Windows Server. Réalisation de labs pratiques de cybersécurité et d’une console SOAR indépendante en Python intégrant Wazuh, workflows d’investigation, journalisation d’audit et enrichissement IOC VirusTotal. Recherche un stage PFE à partir du 15 janvier 2027 (6 mois de préférence, 4 mois possibles).',
    skills: [
      {
        label: 'Sécurité Réseau & Infrastructure',
        items:
          'Sécurité et segmentation réseau, Configuration pare-feu FortiGate, Politiques pare-feu et filtrage, VPN IPsec site-à-site, Routage, TCP/IP et dépannage réseau, Active Directory, DNS et GPO, Windows Server et Linux, VMware et KVM/libvirt',
      },
      {
        label: 'SOC, SIEM & Supervision',
        items:
          'Wazuh et Sysmon, Collecte Syslog centralisée, Analyse d’événements de sécurité, Investigation d’alertes, Analyse d’incidents et investigation IOC, Atomic Red Team',
      },
      {
        label: 'Automatisation de la Sécurité',
        items: 'Scripts Python, API VirusTotal et enrichissement IOC, Workflows SOAR Shuffle, Automatisation de processus de sécurité',
      },
      {
        label: 'Programmation & Développement Logiciel',
        items:
          'Python, JavaScript, Java et SQL, React, Redux et Tailwind CSS, Node.js et Express.js, Stack MERN et Flutter, Développement d’API REST',
      },
      {
        label: 'Bases de Données & Outils',
        items: 'MongoDB, MySQL et SQLite, Docker et Git, Kali Linux',
      },
    ],
    projects: [
      {
        title: '1. Secure Network Infrastructure & Response Lab',
        meta: 'FortiGate · VPN IPsec · Syslog · Wazuh · Shuffle · VMware',
        bullets: [
          'Conception d’une architecture de sécurité réseau multi-site avec pare-feux virtuels FortiGate.',
          'Configuration de la connectivité VPN IPsec site-à-site.',
          'Mise en place de la collecte Syslog centralisée et de la supervision Wazuh.',
          'Préparation de workflows d’automatisation de sécurité avec Shuffle.',
          'Travail sur la segmentation réseau, les politiques pare-feu, la journalisation centralisée et la visibilité sécurité.',
        ],
      },
      {
        title: '2. SIEM & SOC Monitoring Home Lab',
        meta: 'Wazuh · Sysmon · Windows Server 2022 · Active Directory · FortiGate · Atomic Red Team',
        bullets: [
          'Déploiement d’un environnement de supervision de sécurité sous Windows Server 2022 et infrastructure virtualisée.',
          'Configuration d’Active Directory Domain Services, DNS et stratégies de groupe (GPO).',
          'Intégration de Sysmon et des agents Wazuh pour la collecte de télémétrie poste de travail.',
          'Intégration des journaux pare-feu FortiGate dans la supervision centralisée.',
          'Utilisation d’Atomic Red Team pour des simulations contrôlées et l’observation des événements de sécurité.',
          'Analyse d’événements de sécurité sur les environnements endpoint et réseau.',
        ],
      },
      {
        title: '3. Independent SOAR Analyst Console',
        meta: 'Python · SQLite · Wazuh · SSH · VirusTotal API',
        bullets: [
          'Développement indépendant d’une console d’opérations de sécurité pour investiguer et gérer les alertes Wazuh.',
          'Implémentation d’une intégration SSH en lecture seule pour récupérer les données d’alertes Wazuh.',
          'Création d’une file d’alertes avec priorisation et attribution analyste.',
          'Implémentation de workflows d’investigation, clôture et escalade.',
          'Intégration d’un enrichissement VirusTotal déclenché par l’analyste pour l’investigation d’IOC.',
          'Ajout de dispositions d’investigation obligatoires et d’une piste d’audit pour améliorer la traçabilité.',
        ],
      },
      {
        title: '4. Web Application Penetration Testing',
        meta: 'OWASP Juice Shop · Kali Linux · Sécurité Applicative Web',
        bullets: [
          'Réalisation d’une évaluation de sécurité structurée de l’application d’entraînement OWASP Juice Shop.',
          'Exploration des faiblesses applicatives web courantes et méthodologies de test.',
          'Documentation de l’évaluation dans un rapport technique structuré.',
        ],
      },
      {
        title: '5. Développement d’Applications Full-Stack & Mobiles',
        meta: 'React · Node.js · Express.js · MongoDB · Flutter',
        bullets: [
          'Développement d’applications web et mobiles pour différents besoins métiers.',
          'Réalisation d’interfaces frontend, services backend, API et intégrations bases de données.',
          'Mise en place de tableaux de bord administratifs et workflows applicatifs.',
          'Application des pratiques d’ingénierie logicielle pour livrer des solutions fonctionnelles.',
        ],
      },
    ],
    experience: [
      {
        role: 'Développeur Logiciel Freelance',
        period: '2021 – Présent',
        bullets: [
          'Développement et livraison en autonomie de plus de 15 projets logiciels pour des particuliers et des entreprises.',
          'Réalisation d’applications web full-stack, mobiles, services backend et tableaux de bord administratifs.',
          'Conception et intégration d’API REST, bases de données, systèmes d’authentification et workflows.',
          'Traduction des besoins clients en solutions techniques, débogage et livraison complète.',
          'Adaptation continue à diverses technologies et défis techniques.',
        ],
      },
      {
        role: 'Stagiaire Développeur Full-Stack — SARtex',
        period: '2023 | 4 mois',
        bullets: [
          'Participation au développement d’applications full-stack durant un stage professionnel.',
          'Contribution à l’implémentation frontend et backend.',
          'Participation au débogage, au développement de fonctionnalités et à la résolution de problèmes techniques.',
        ],
      },
      {
        role: 'Stagiaire Développeur Full-Stack — SITEX',
        period: 'Juin – Septembre 2021',
        bullets: [
          'Acquisition d’expérience pratique en développement logiciel en milieu professionnel.',
          'Contribution au développement applicatif et à l’implémentation technique.',
          'Utilisation de technologies et outils de développement pour répondre aux besoins applicatifs.',
        ],
      },
      {
        role: 'Stagiaire — TexPro',
        period: 'Février – Avril 2020',
        bullets: [
          'Réalisation d’un stage professionnel chez TexPro (février – avril 2020).',
        ],
      },
    ],
    education: [
      {
        degree: 'Cycle Ingénieur en Cybersécurité — Dernière Année',
        status: 'En cours',
        school: 'EPI Digital School, Tunisie',
      },
      {
        degree: 'Licence en Développement Logiciel',
        status: 'Obtenue',
        school: 'Institut Supérieur de Kébili, Tunisie',
      },
    ],
    certifications: [
      'AWS Certified Solutions Architect',
      'MongoDB Certified Developer',
      'Cisco Certification',
      'ISO 27001 Certification',
      'Azure Certification',
    ],
    languages: 'Arabe · Français · Anglais',
  },
};
