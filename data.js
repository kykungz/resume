export const skills = [
  {
    label: 'Languages & Frameworks',
    value:
      'TypeScript, JavaScript, SQL, React, Next.js, React Native, Node.js, GraphQL, ethers.js',
  },
  {
    label: 'Infrastructure & Data',
    value:
      'Terraform, Google Cloud (GKE, Cloud SQL, KMS, Cloud Armor), Kubernetes, Helm, Istio, Cloudflare, PostgreSQL, ClickHouse, Valkey/Redis, OpenTelemetry',
  },
]

export const education = {
  ku: {
    date: 'Aug 2016 – Aug 2020',
    title: 'Kasetsart University, Software and Knowledge Engineering',
    location: 'Bangkok, Thailand',
    description: /* html */ `<em>B.E., Software and Knowledge Engineering</em> with First Class Honors (GPA: 3.61/4.00)`,
  },
}

export const experience = {
  nansen: {
    date: 'Jun 2022 – Present',
    role: 'Senior Software Engineer',
    org: 'Nansen',
    location: 'Remote, Singapore',
    description:
      'Leading blockchain analytics platform providing actionable insights for crypto investors.',
    list: [
      'Built Nansen Trade’s production infrastructure from scratch with Terraform on GCP (GKE, Istio, Gateway API, Cloud SQL, Valkey, Cloud CDN, Cloudflare); now own infrastructure for all products, incl. Superapp, Weaver, and Auth.',
      'Built the infrastructure for the High-Security Enclave that runs Weaver, Nansen’s trading API: isolated GCP projects with zero human access and signed-image-only deploys.',
      'Led Superapp’s full migration from Cloud Run to GKE and Helm, built the shared application Helm chart, and moved the frontend to CDN-served static hosting on GCS.',
      'Set up observability and on-call for Trade: OpenTelemetry tracing, Grafana alerts paged through Grafana OnCall, and private cluster access for engineers over Tailscale.',
      'Sped up CI by moving to a pnpm/Turborepo monorepo with a remote build cache on GCS.',
      'Served as the Technical Lead for the Portfolio team, driving over 300K new users to the app.',
      'Led the rewrite of app.nansen.ai from a legacy Python web app to React and TypeScript.',
    ],
  },
  apeboard: {
    date: 'Aug 2021 – Jun 2022',
    role: 'Co-founder & Chief Technology Officer',
    org: 'Ape Board',
    location: 'Remote, Singapore',
    description:
      'DeFi portfolio tracker for 375+ protocols on 33 chains; acquired by Nansen in May 2022 ($10M+).',
    list: [
      'Co-founded and scaled the platform to 2.4M+ users in a year, leading to its acquisition.',
      'Built on-chain DeFi pricing from liquidity pools and per-address farming position lookups, plus the TypeScript backend and indexers.',
      'Open source: published a registry of DeFi farming contracts for community contributions, plus public forks of Terra’s hive-graph and ethers.js (Multicall, batched JSON-RPC).',
    ],
  },
  scb10x: {
    date: 'Jun 2020 – Aug 2021',
    role: 'Software Engineer',
    org: 'SCB 10X',
    location: 'Bangkok, Thailand',
    description:
      'Part of SCB 10X’s Venture Builder team under Siam Commercial Bank (SCB).',
    list: [
      'Technical Lead for GoTripPass, a no-markup hotel subscription: unified 3 supplier APIs (REST, SOAP) into one WebSocket-streamed NestJS search, added self-service listings for hotels without APIs, and built a deals API for partners (OYO, H.I.S., AWC, Chatrium, Erawan).',
      'Led full-stack development of PartyHaan Seller Center, a group-buying app with 55,000+ users.',
      'Led full-stack development of Mhao-Mhao, a wholesale marketplace connecting online sellers with brands such as Zwilling, Bodum, and Esprit; launched in 3 months by a team of 5.',
    ],
  },
  cleverse: {
    date: 'Aug 2019 – Jun 2020',
    role: 'Software Engineer Intern & Part-time',
    org: 'Cleverse',
    location: 'Bangkok, Thailand',
    description:
      'Venture-building company creating and scaling tech startups across various industries.',
    list: [
      'Led Thailand’s COVID-19 case and news tracking website, shipped in one week (React, Next.js, TypeScript on Vercel) with a headless WordPress CMS and an Airtable back office.',
      'Scaled it in two days for a feature inside LINE (44M users), replacing per-request calls to slow, rate-limited sources with an hourly ETL precomputing clean data into Google Cloud Storage.',
      'Led the React Native app for the government’s COVID-19 check-in platform, which reached 24M+ users and 110M+ check-ins.',
    ],
  },
  omnivirt: {
    date: 'Jun 2019 – Aug 2019',
    role: 'Software Engineer Intern',
    org: 'OmniVirt',
    location: 'San Francisco, CA',
    description:
      'Internship at a Silicon Valley-based tech startup (acquired by Facebook), specializing in immersive advertising (3D, VR/AR, 360°).',
    list: [
      'Built a live 3D demo conferencing system for advertising clients with React and Ruby on Rails.',
      'Improved UX and SEO, increasing platform traffic by 80%.',
    ],
  },
  nisitgen: {
    date: 'Jun 2018 – Aug 2019',
    role: 'Co-founder & Chief Technology Officer',
    org: 'Nisit Gen',
    location: 'Bangkok, Thailand',
    description:
      'Co-founded a startup focused on enhancing university student opportunities and self-improvement.',
    list: [
      'Built a student privilege membership platform that reached 100,000+ users in three months.',
      'Built the React/Gatsby frontend and Node.js backend on App Engine with Firestore.',
    ],
  },
  wongnai: {
    date: 'Jun 2018 – Aug 2018',
    role: 'Software Engineer Intern',
    org: 'Wongnai Media Co., Ltd.',
    location: 'Bangkok, Thailand',
    description:
      'Interned at Wongnai Media, Thailand’s largest restaurant review platform.',
    list: [
      'Built a trip review platform (React/Redux, Node.js microservices, GraphQL gateway), increasing traffic and retention by 30%.',
    ],
  },
  // sellsuki: {
  //   date: 'Jun 2017 - Aug 2017',
  //   role: 'Software Engineer Intern',
  //   org: 'Sellsuki Co., Ltd.',
  //   location: 'Bangkok, Thailand',
  //   description:
  //     'Interned at Sellsuki, a tech startup specializing in omnichannel e-commerce (acquired by LINE Corporation).',
  //   list: [
  //     'Contributed to the development of the Akita Warehouse Management System (WMS), improving inventory management processes.',
  //     'Developed full-stack features using Vue.js for the frontend and Node.js with MySQL for the backend, ensuring efficient data handling.',
  //   ],
  // },
}

export const speaker = {
  riseRethink: {
    date: 'Jan 2023',
    title: /* html */ `Guest Speaker: <i>"Successes, Failures, and Lessons Learned from Venture Building"</i> at RISE RETHINK 2023`,
    description:
      'Discussed venture-building experiences, including successes, failures, and key lessons learned in the Web3 space.',
  },
  blockchainThailand: {
    date: 'Nov 2022',
    title: /* html */ `Guest Speaker: <i>"The Past, Present and Future of Web3 Infra"</i> at Thailand Blockchain Genesis 2022`,
    description:
      'Analyzed the evolution of Web3 infrastructure, its current state, and future potential in the blockchain ecosystem.',
  },
  gameOfFounder: {
    date: 'Nov 2022',
    title: /* html */ `Guest Speaker at Game of Founder 2022`,
    description:
      'Provided an inspirational talk on entrepreneurship and shared insights from personal success stories.',
  },
  thaiProgrammer: {
    date: 'Sep 2022',
    title: /* html */ `Guest Speaker: <i>"How to Become a DeFi Developer"</i> at Thai Programmer Association`,
    description:
      'Explored the technical journey and essential skills required to excel as a DeFi developer.',
  },
  readyToStart: {
    date: 'Jun 2022',
    title: /* html */ `Guest Speaker at Ready to Start by Young Entrepreneur Assembly Hub`,
    description:
      'Motivated university students with a talk on career opportunities and the mindset needed for success.',
  },
  kuBlockchain: {
    date: 'Apr 2022',
    title: /* html */ `Guest Lecturer: <i>"Landscape of Blockchain/DeFi Industry"</i> at Kasetsart University`,
    description:
      'Provided a comprehensive lecture and workshop on the current trends and opportunities in the Blockchain/DeFi industry.',
  },
  devsSpeak: {
    date: 'May 2020',
    title: /* html */ `Guest Speaker: <i>"Devs Speak: Riding the Tide"</i> by Microsoft Tech Community APAC`,
    description:
      'Presented the technical challenges and solutions involved in building Thailand’s COVID-19 tracking website.',
  },
  firebase: {
    date: 'Nov 2018',
    title: /* html */ `Guest Speaker: <i>"Firebase Foundations"</i> at Kasetsart University`,
    description:
      'Introduced Firebase’s capabilities, including database, authentication, and hosting, to computer engineering students.',
  },
}

export const awards = {
  thairath: {
    date: 'Mar 2021',
    title: /* html */ `First Runner-Up at <i>Thairath Online Hackathon: "The Future of Publishers"</i>`,
    description:
      'Developed an online consumer research and survey platform where users earn money by completing surveys, leveraging Next.js, LINE Messaging API, and Cloud Firestore.',
  },
  siriventure: {
    date: 'May 2018',
    title: /* html */ `The Winner of <i>SiriVentures Hackathon: "Liveable Society"</i>`,
    description:
      'Created a chatbot powered by smart AI to connect condominium residents with resources, utilizing LINE Messaging API, Express.js, and Google Cloud Vision API.',
  },
  tesco: {
    date: 'Mar 2018',
    title: /* html */ `First Runner-Up at <i>Tesco Lotus Hackathon: "Revolutionizing Retail Towards Thailand 4.0"</i>`,
    description:
      'Built an online shopping cart that allows users to create and share buying lists for commission fees, implemented with React, Redux, and Firebase Realtime Database.',
  },
  ywc: {
    date: 'Jan 2018',
    title: /* html */ `Best Innovation Award at <i>Young Webmaster Camp 15<sup>th</sup></i>`,
    description:
      'Developed a promotion-sharing platform where users gain discounts by sharing promotions, using Vue.js and Firebase Realtime Database.',
  },
  exceed: {
    date: 'Jul 2017',
    title: /* html */ `Best Software Award at <i>eXceed Camp 14<sup>th</sup></i>`,
    description:
      'Created a smart IoT water bottle that tracks water consumption behavior and provides suggestions, using jQuery and Arduino as a sensor device.',
  },
  localhackday: {
    date: 'Dec 2016',
    title: /* html */ `First Place at <i>Local Hack Day Hackathon</i>, hosted by <i>GitHub</i> and <i>Major League Hacking</i>`,
    description:
      'Won with a mobile app that acts as a customizable remote control for computer shortcuts, built using Java for both Android and Desktop applications.',
  },
}

export const extra = {
  msp: {
    date: 'Aug 2019 – Aug 2020',
    title: 'Microsoft Student Partner',
    description:
      'Engaged in Microsoft’s program, promoting tech and leading workshops on Microsoft tools and development frameworks.',
  },
  yeah: {
    date: 'Jun 2018 – Jun 2019',
    title: 'Board of Directors, Young Entrepreneur Assembly Hub',
    description:
      'Directed Thailand’s largest young entrepreneur group, partnering with 15 universities to inspire innovation.',
  },
  uhack: {
    date: 'Apr 2019',
    title: 'Founding Member & Organizer, UHack Kasetsart Hackathon',
    description:
      'Co-founded and organized a hackathon to drive innovation and entrepreneurship among university students.',
  },
  barcamp: {
    date: 'Aug 2018',
    title: 'Project Manager, Barcamp Bangkhen 9',
    description:
      'Led the dev team for Barcamp Bangkhen conference, ensuring smooth tech operations at Kasetsart University.',
  },
  ta: {
    date: 'Jan 2018 – Nov 2018',
    title: 'Teaching Assistant, Kasetsart University',
    description:
      'Assisted in teaching and mentoring students in Computer Programming I and Object-Oriented Programming II.',
  },
}
