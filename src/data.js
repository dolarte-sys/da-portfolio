// All portfolio content lives here — edit this file to update the site.

// Files in /public are served under the site's base path (e.g. /da-portfolio/ on GitHub Pages).
const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const profile = {
  name: 'David Rey Olarte',
  firstName: 'David',
  title: 'Full-Stack Software Engineer',
  location: 'Metro Manila, Philippines',
  email: 'dolarte.me@gmail.com',
  // TODO: replace with your LinkedIn profile URL
  linkedin: '',
  github: '',
  yearsExperience: '8+',
  // Photo lives in public/images; swap the file or change this path.
  photo: asset('images/profile.jpg'),
  summary:
    'I build web applications with React, Next.js, Node.js and TypeScript — across healthcare, finance, e-commerce and banking. Lately I have been going deeper into API integrations, authentication and running services in production.',
};

export const marquee = [
  'React', 'Next.js', 'Node.js', 'TypeScript', 'GraphQL', 'PostgreSQL', 'Wise API',
  'Microsoft Graph', 'SAML SSO', 'OIDC', 'Docker', 'AWS', 'Grafana', 'Cypress',
];

export const projects = [
  {
    name: 'Payroll Automation',
    tag: 'Internal tool · Solo project',
    company: 'digital media factory AG',
    status: 'In live use',
    image: asset('images/payroll.svg'),
    imageAlt: 'Illustration of the payroll tool: a payroll run with transfer amounts, statuses and a Pay out via Wise button',
    blurb:
      'Turned manual payroll payouts into a one-click flow inside the HR system: transfers are created from HR data, paid out in bulk through Wise, and reconciled back automatically.',
    points: [
      'Creates payroll transfers from the HR system, pays them out in bulk via the Wise API and syncs payment status back.',
      'Embedded into Horilla HRMS as an iframe module, so HR staff run payouts without switching systems or managing another login.',
      'Access secured with short-lived signed JWTs issued by Horilla and validated by the Node.js backend; Wise credentials never reach the browser.',
    ],
    stack: ['React', 'Node.js', 'Wise API', 'JWT', 'Horilla HRMS'],
    flow: ['HR system', 'Payroll tool', 'Wise', 'Reconcile'],
  },
  {
    name: 'PathGate',
    tag: 'Identity & Access Management · Project lead',
    company: 'digital media factory AG',
    status: 'Production · Swiss SME clients',
    image: asset('images/pathgate.svg'),
    imageAlt: 'Diagram of PathGate: HR data flows through PathGate to Microsoft 365, Salesforce and Google Workspace for joiners, movers and leavers',
    blurb:
      'A multi-tenant identity and access management service based on OpenIAM. I led the project and built and ran it, from setup through user acceptance testing and an external security assessment.',
    points: [
      'Led project management end to end: planned scope and timelines, coordinated with the client’s business owner and the external security assessor, and drove delivery through UAT.',
      'Joiner, mover and leaver automation turns HR data into accounts, groups and Microsoft 365 licences — access opens on start date and closes on exit.',
      'Integrated Microsoft Entra ID (Graph API, certificate auth), Salesforce (provisioning + SAML SSO) and Google Workspace, with self-service access requests and manager approval.',
      'Scripted onboarding reduces a new client to a single configuration: branded site, subdomain, TLS, policies and HR sync.',
      'Grafana monitoring and alerting, nightly encrypted off-site backups, SSH hardening, incident root-cause analysis and penetration-test support.',
      'UAT with the client’s business owner across every joiner, mover and leaver scenario — zero failed cases.',
    ],
    stack: ['OpenIAM', 'Microsoft Graph', 'Entra ID', 'Salesforce', 'SAML SSO', 'OIDC', 'Grafana', 'Docker', 'RHEL / Alma'],
    flow: ['HR data', 'PathGate', 'M365 · Salesforce · Google'],
  },
];

export const experience = [
  {
    company: 'digital media factory AG',
    location: 'Switzerland (Remote)',
    role: 'Product Owner & Software Engineer',
    period: 'Sep 2025 – Present',
    points: [
      'Built a payroll automation tool (React, Node.js, Wise API) now used for internal payroll.',
      'Led PathGate, a multi-tenant IAM platform for Swiss SME clients — owning project management as well as the build and day-to-day operations.',
    ],
    current: true,
  },
  {
    company: 'Theodore Drew and Associates',
    location: 'Philippines',
    role: 'Full Stack Developer',
    period: 'Feb 2024 – Aug 2025',
    points: [
      'Led an integration between Applicant Tracking Systems (primarily Bullhorn) and the company’s LMS for US healthcare staffing organisations.',
      'Built features and improved the LMS with Next.js and Directus for a clearer interface and better performance.',
      'Handled client technical support: investigated bugs, found root causes and shipped fixes.',
    ],
  },
  {
    company: 'Symph, Inc.',
    location: 'Philippines',
    role: 'Full Stack Developer',
    period: 'May 2022 – Jun 2023',
    points: [
      'Built features for an online booking platform for psychologists.',
      'Optimised APIs for a financial services client to cut response times.',
      'Improved front- and back-end components of a booking system for hospital and laboratory services.',
    ],
  },
  {
    company: 'AXA Philippines',
    location: 'Philippines',
    role: 'Application Engineer (Project-Based)',
    period: 'Apr 2021 – Sep 2021',
    points: [
      'Developed features for an e-commerce platform with Node.js and Angular.',
      'Worked with the Scrum Master, Business Analyst and QA across all delivery phases.',
      'Implemented Google Analytics tracking to give stakeholders user-behaviour data.',
    ],
  },
  {
    company: 'digital media factory AG',
    location: 'Switzerland (Remote)',
    role: 'Web Developer',
    period: 'Feb 2018 – Dec 2021',
    points: [
      'Designed and developed a social job network for photographers and filmmakers with React, Node.js, Firebase and AWS.',
      'Built automated end-to-end tests with Cypress on BrowserStack to reduce manual testing time.',
      'Worked across the lifecycle from requirements to deployment, and diagnosed production issues through log analysis.',
    ],
  },
  {
    company: 'Diebold Nixdorf',
    location: 'Philippines',
    role: 'Associate Software Engineer',
    period: 'Jul 2017 – Dec 2017',
    points: [
      'Developed and maintained user interfaces for embedded ATM software used by Philippine banks.',
      'Investigated production issues and documented resolutions for the support knowledge base.',
    ],
  },
];

export const skills = [
  { group: 'Front-end', items: ['React', 'Next.js', 'Angular', 'Tailwind CSS'] },
  { group: 'Back-end & APIs', items: ['Node.js', 'GraphQL', 'REST APIs', 'Directus', 'Python', 'Groovy'] },
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python'] },
  { group: 'Databases', items: ['PostgreSQL', 'Firebase'] },
  {
    group: 'Integrations & Auth',
    items: ['Wise API', 'Microsoft Graph API', 'Salesforce', 'Google Workspace', 'JWT', 'SAML SSO', 'OIDC', 'OpenIAM'],
  },
  { group: 'Infrastructure', items: ['Docker', 'Linux (RHEL / Alma)', 'AWS', 'Grafana', 'restic'] },
  {
    group: 'Testing & Delivery',
    items: ['Project management', 'Jest', 'Cypress', 'BrowserStack', 'Postman', 'UAT', 'BDD', 'Jira', 'Confluence', 'Azure DevOps', 'Git / GitHub'],
  },
];

export const education = {
  school: 'STI College',
  location: 'Philippines',
  degree: 'Bachelor of Science in Information Technology',
  period: '2013 – 2017',
};

export const languages = [
  { name: 'English', level: 'Professional' },
  { name: 'Filipino', level: 'Native' },
];

// Neural-network view of the skills (Skills section).
// Layers run left → right; the last layer is what the skills add up to.
export const network = {
  layers: [
    { label: 'Languages', nodes: ['TypeScript', 'JavaScript', 'Python', 'Groovy'] },
    { label: 'Frameworks', nodes: ['React', 'Next.js', 'Angular', 'Node.js', 'GraphQL', 'Directus'] },
    { label: 'Data & services', nodes: ['PostgreSQL', 'Firebase', 'Wise API', 'MS Graph', 'Salesforce', 'OpenIAM'] },
    { label: 'Security & ops', nodes: ['JWT', 'SAML / OIDC', 'Docker', 'AWS', 'Grafana', 'Cypress'] },
    { label: 'Output', nodes: ['Web apps', 'Payments', 'Identity & access', 'Production ops'] },
  ],
  // [from, to] — the weighted connections a signal can travel along.
  edges: [
    ['TypeScript', 'React'], ['TypeScript', 'Next.js'], ['TypeScript', 'Angular'], ['TypeScript', 'Node.js'],
    ['TypeScript', 'GraphQL'], ['TypeScript', 'Directus'],
    ['JavaScript', 'React'], ['JavaScript', 'Next.js'], ['JavaScript', 'Node.js'], ['JavaScript', 'Directus'],
    ['Python', 'MS Graph'], ['Python', 'Docker'], ['Python', 'Grafana'],
    ['Groovy', 'OpenIAM'],

    ['React', 'Firebase'], ['React', 'Wise API'], ['React', 'Web apps'],
    ['Next.js', 'PostgreSQL'], ['Next.js', 'Web apps'],
    ['Angular', 'Cypress'],
    ['Node.js', 'PostgreSQL'], ['Node.js', 'Firebase'], ['Node.js', 'Wise API'], ['Node.js', 'MS Graph'], ['Node.js', 'Salesforce'],
    ['GraphQL', 'PostgreSQL'],
    ['Directus', 'PostgreSQL'],

    ['PostgreSQL', 'Docker'], ['PostgreSQL', 'AWS'], ['PostgreSQL', 'Web apps'],
    ['Firebase', 'AWS'], ['Firebase', 'Web apps'],
    ['Wise API', 'JWT'], ['Wise API', 'Payments'],
    ['MS Graph', 'SAML / OIDC'],
    ['Salesforce', 'SAML / OIDC'],
    ['OpenIAM', 'SAML / OIDC'], ['OpenIAM', 'Docker'], ['OpenIAM', 'Identity & access'],

    ['JWT', 'Payments'], ['JWT', 'Identity & access'],
    ['SAML / OIDC', 'Identity & access'],
    ['Docker', 'Production ops'],
    ['AWS', 'Web apps'], ['AWS', 'Production ops'],
    ['Grafana', 'Production ops'],
    ['Cypress', 'Web apps'],
  ],
};
