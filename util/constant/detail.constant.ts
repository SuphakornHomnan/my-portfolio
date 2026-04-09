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
  Data Specialist and Software Engineer with 2+ years of experience in InsureTech and EdTech, delivering measurable business impact through data transformation and workflow automation. Partnered with cross-functional teams to reduce cloud overhead by 60% and improve operational efficiency by 50%. Skilled in BigQuery, dbt, and NestJS, with a Master’s in Business Analytics from the University of Bath and a strong focus on enabling data-driven executive decisions.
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
    img: "/rabbit.avif",
    position: "Data Analyst",
    company: "Rabbit Care · Full-time",
    startDate: "2025-08",
    endDate: "",
    location: "Bangkok, Thailand · On-site",
    description: `Rabbit Care is Thailand's leading online insurance (InsurTech) and financial product comparison platform (FinTech). Rabbit Care envisions becoming the foremost online insurance and financial product comparison platform in Southeast Asia, empowering customers in multiple Southeast Asian countries, including Vietnam, Malaysia, Singapore and the Philippines.
    • Spearheaded the end-to-end audit and negotiation process for 400+ motor telesales commissions, collaborating closely with HR and 20+ Sales Supervisors to guarantee 100% accuracy in monthly payroll.
    • Presented cloud cost-optimization strategies to management, achieving a 65–80% reduction (approx. ฿13K/month) in BigQuery overhead through the implementation of refined data scanning.
    • Ensured data quality by converting complex multi-source payment fee data into clear financial insights for leadership, resolving ad-hoc queries to secure the precise collection of support budgets.
    • Orchestrated the restoration of dbt Cloud pipelines, increasing success rates from 0% to 95%, and advocated for 4+ ETL scripts on GCP Cloud Run to automate daily reporting.
    • Designed and socialized 5+ interactive Looker Studio dashboards, providing Sales and Marketing teams with real-time KPI visibility and effectively explaining data trends to facilitate executive decision-making.
    • Consulted with the Sales Management team to translate business requirements into optimal data solutions, querying BigQuery raw data to generate actionable strategic insights.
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
    JavaScript · MongoDB · Express.js · NoSQL · Docker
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
