import {
  QuickLink,
  HeaderDetail,
  EducationInfo,
  ExperienceInfo,
  ProjectInfo,
  CertificateItem,
} from "../../interfaces";

export const quickLinks: QuickLink[] = [
  {
    text: "Github",
    href: "https://github.com/SuphakornHomnan",
  },
  {
    text: "LinkedIn",
    href: "https://www.linkedin.com/in/suphakorn-homnan/",
  },
  { text: "Email", href: "mailto:supakornhomnan@gmail.com" },
];

export const description = `
Data Analyst at Artelia Thailand (Shell Mobility project), turning data into practical business results across Maintenance, InsurTech, and EdTech. Proven track record of saving ~$0.32M in OPEX budget through maintenance and contract optimization, cutting cloud costs by 60% (~$1,000/month) with 95%+ pipeline uptime, and delivering management KPI dashboards and 100%-accurate commission audits for 400+ sales agents.
`;

export const headerDetail: HeaderDetail = {
  profile: "/me.jpg",
  profileAlt: "Nice",
  subtitle: "Data Analyst",
  title: "Suphakorn Homnan",
};

export const infoList: EducationInfo[] = [
  {
    logo: "/bath.jpeg",
    title: "University of Bath",
    degree: "Master of Science - MSc, Business Analytics",
    startDate: "2023-10",
    endDate: "2024-10",
    grade: "Merit (Second Class Honour)",
  },
  {
    logo: "/cmu.png",
    title: "Chiang Mai University",
    degree: "Bachelor of Engineering - BE, Computer Engineering",
    startDate: "2017-08",
    endDate: "2021-04",
    grade: 2.98,
  },
  {
    logo: "/acl.png",
    title: "Assumption College Lampang",
    degree: "High School",
    startDate: "2011-05",
    endDate: "2017-02",
    grade: 3.38,
  },
];

export const experiencesInfo: ExperienceInfo[] = [
  {
    img: "/artelia.jpg",
    position: "Asset Performance & Maintenance Data Analyst Engineer",
    company: "Artelia Thailand - Engineering · Full-time",
    startDate: "2026-06",
    endDate: "",
    location: "Bangkok, Thailand · On-site",
    description: `Artelia Thailand (International Engineering Consultancy — Shell Mobility Project).
    - Develop data-driven maintenance strategies, OPEX budgets, KPI/carbon reports, and work order performance tracking (SLA compliance, repeat tasks).
    - Coordinate with engineering and procurement teams to deliver ~$320K in OPEX Savings via asset utilization analysis, contract optimization, contractor QA, and asset replacement.
    - Support teams on CMMS and asset profile platforms, spoke at Artelia DigiWeek on digital asset performance, and handled ad-hoc reports and meeting minutes.
    `,
    link: "https://www.arteliagroup.com/artelia-thailand/",
    skills: `
    Microsoft Excel, Microsoft Powerpoint, Python, Microsoft Power BI
    `,
  },
  {
    img: "/rabbit.avif",
    position: "Data Analyst",
    company: "Rabbit Care · Full-time",
    startDate: "2025-08",
    endDate: "2026-06",
    location: "Bangkok, Thailand · On-site",
    description: `Rabbit Care is Thailand's leading online insurance (InsurTech) and financial product comparison platform (FinTech). Rabbit Care envisions becoming the foremost online insurance and financial product comparison platform in Southeast Asia, empowering customers in multiple Southeast Asian countries, including Vietnam, Malaysia, Singapore and the Philippines.
    • Audited monthly commissions for 400+ sales agents (100% accurate) and checked partner insurer fee campaigns (2.5%–7% share) to help grow sales.
    • Optimized the BigQuery scripts to cut costs by 60% (~1,000 USD/month) and fixed old data pipelines (dbt) to run reliably 95+% of the time.
    • Built 5+ Looker Studio dashboards so Sales, Marketing, and Management could track KPIs easily, and combined data from different sources for management reports.
    `,
    link: "https://rabbitcare.com/",
    skills: `
    BigQuery, Google sheets, Looker Studio, dbt, python (Flask), Google Cloud Platform (GCP)
    `,
  },
  {
    img: "/Larngear.png",
    position: "Software Engineer",
    company: "Larngear Technology co.,ltd · Full-time",
    startDate: "2022-08",
    endDate: "2023-01",
    location: "Nonthaburi, Thailand · Remote",
    description: `Larngear Technology has demonstrated unwavering commitment to the research and development of cutting-edge Augmented Reality (AR) solutions, thereby cementing its position as one of the foremost providers of AR solutions worldwide.
      • Developed an internal Learning Management System (LMS) for food industry corporations on docker containerization environment
      • Wrote SQL queries to manage and organize data in the back-office system
      • Facilitated software delivery via Jira (Sprint Planning), reducing project delays by 15% through optimized requirement mapping.
`,
    skills: `
    Next.js, NestJS, Docker, Project Management, Jira, SQL
            `,
    link: "https://demo-lms.larngeartech.com/",
  },
  {
    img: "/wisdomlogo.png",
    position: "Software Engineer",
    company: "Wisdom Epic Coding · Full-time",
    startDate: "2021-05",
    endDate: "2022-07",
    location: "Chiang Mai, Thailand · Hybrid",
    description: `This company specializes in developing applications that support the real estate industry, particularly for Wisdom Property, an estate company. In addition, they also provide software development services to other businesses as a software house.
    •  Developed an in-house property management web application for the property industry using ExpressJS and connected with MongoDB, hosted on AWS EC2 servers.
    •  Collaborated with cross-functional business units via Scrum and Kanban methodologies to translate complex data requirements into technical specifications, accelerating the project delivery lifecycle by 20%.`,
    skills: `
    JavaScript, MongoDB, Express.js, NoSQL, Docker
        `,
    link: "https://thewisdomproperty.com/",
  },
];

export const projectsInfo: ProjectInfo[] = [
  {
    title:
      "Clustering and Thematic Analysis of TikTok Content For Insights into Social Media Trends",
    logo: "/bath.jpeg",
    company: "University of Bath",
    startDate: "2024-06",
    endDate: "2024-08",
    description: `
  Analyzed a 10K+ record TikTok dataset using TF-IDF and K-means clustering to identify content segments and drive engagement insights.
  `,
    skills: `
  Exploratory Data Analysis, Text Mining, Text Clustering, Text preprocessing, Data Visualization
  `,
    link: "https://drive.google.com/file/d/17El9vNVcJ_GgbW7yk6jMOqrWsisupX4U/view",
  },
  {
    title: "M3 Competition Forecasting Model",
    logo: "/bath.jpeg",
    company: "University of Bath",
    startDate: "2023-12",
    endDate: "2024-01",
    description: `
    Built an automated time-series framework (ARIMA/ETS) using parallel processing, achieving a 3x acceleration in cross-validation training cycles.   
  `,
    skills: `
    Forecasting, Regression, ETS, ARIMA, R (Programming Language)
  `,
    link: "https://drive.google.com/file/d/1BjkRMGJvAiFtzgCJ9ze-lCJci9WqO7a2/view",
  },
];

export const certificateItemsOne: CertificateItem[] = [
  {
    title: "Supervised Machine Learning: Regression and Classification ",
    logo: "/deep_learning.png",
    company: "DeepLearning.AI",
    date: "Issued by February 2025",
    links:
      "https://www.coursera.org/account/accomplishments/verify/R3Y2BX5V1L01",
    credentialId: "R3Y2BX5V1L01",
  },
  {
    title: "Advanced Learning Algorithms",
    logo: "/deep_learning.png",
    company: "DeepLearning.AI",
    date: "Issued by February 2025",
    links:
      "https://www.coursera.org/account/accomplishments/verify/PWRUYQRGWPHU",
    credentialId: "PWRUYQRGWPHU",
  },
  {
    title: "Unsupervised Learning, Recommenders, Reinforcement Learning",
    logo: "/deep_learning.png",
    company: "DeepLearning.AI",
    date: "Issued by February 2025",
    links:
      "https://www.coursera.org/account/accomplishments/records/6ENSVG2IXPNL",
    credentialId: "6ENSVG2IXPNL",
  },
  {
    title: "TOEIC",
    logo: "/toeic.jpg",
    company: "CENTER FOR PROFESSIONAL ASSESSMENT (THAILAND)",
    date: "Issued by January 2025",
    links:
      "https://drive.google.com/file/d/1NdMa00BcaLXr_Z0cqKhy4ICAxvs7rYrE/view?usp=sharing",
    credentialId: "",
  },
  {
    title: "MSc Consulting Project",
    logo: "/bath.jpeg",
    company: "University of Bath",
    date: "Issued by March 2024",
    links:
      "https://drive.google.com/file/d/1O66TPo6SKUt_5rrHZMLj77asP3f3mliw/view?usp=sharing",
    credentialId: "",
  },
  {
    title: "The Big Team Challenge 2023",
    logo: "/bath.jpeg",
    company: "University of Bath",
    date: "Issued by October 2023",
    links:
      "https://drive.google.com/file/d/10g9HXNjl5GhYvqbVNGJj-u7wcjrRA1pN/view?usp=sharing",
    credentialId: "",
  },
  {
    title: "Clean Code",
    logo: "/udemy.png",
    company: "Udemy",
    date: "Issued by April 2023",
    links:
      "https://www.udemy.com/certificate/UC-4f1a2a84-2381-4546-a59e-a0bd23edb9f6/",
    credentialId: "UC-4f1a2a84-2381-4546-a59e-a0bd23edb9f6",
  },
  {
    title: "Excel Macros & Excel VBA Programming for Beginners",
    logo: "/udemy.png",
    company: "Udemy",
    date: "Issued by April 2023",
    links:
      "https://www.udemy.com/certificate/UC-a6a4bdc0-81fa-44b9-894b-34b322109632/?utm_source=sendgrid.com&utm_medium=email&utm_campaign=email",
    credentialId: "UC-a6a4bdc0-81fa-44b9-894b-34b322109632",
  },
  {
    title: "How to make a good presentation design",
    logo: "/futureskill.jpeg",
    company: "FutureSkill",
    date: "Issued by January 2023",
    links:
      "https://drive.google.com/file/d/1L2Ydtb1N4HOUBHWBi7RC0rqTEeHACDbh/view?usp=sharing",
    credentialId: "",
  },
  {
    title: "Version Control",
    logo: "/coursera.png",
    company: "Coursera",
    date: "Issued by July 2022",
    links:
      "https://www.coursera.org/account/accomplishments/certificate/JGVJCJPNT3XT",
    credentialId: "",
  },
  {
    title: "Purpose-built-Database",
    logo: "/skooldio.jpeg",
    company: "Skooldio",
    date: "Issued by July 2022",
    links:
      "https://www.skooldio.com/certificate/1711bdb7-6318-4bf1-ab84-48ec61eb8ff6",
    credentialId: "",
  },
];
