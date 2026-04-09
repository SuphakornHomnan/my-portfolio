import {
  QuickLink,
  HeaderDetail,
  EducationInfo,
  ExperienceInfo,
  ProjectInfo,
  CertificateItem,
} from "../../interfaces";

export const languages: string[] = [
  "Advanced: Javascript, Typescript, SQL",
  "Intermediated: VBA, Python, R, Looker studio, Tableau, Docker, English (TOEIC 745)",
  "Soft skills: Problem-solving, Negotiate, Adaptability, Result-driven",
];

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
  Data Consultant with a strong foundation in Business Analytics from Bath University. 
  I specialize in using SQL and Python to build ETL effectively with various data sources (BigQuery), 
  driving data quality and providing actionable data. With proven experience in the Educational Tech projects, 
  I currently working on the InsurerTech as a Data Analyst, responsible for ensuring data quality and 
  managing data pipelines before implementing dashboards to uncover hidden insights. 
`;

export const headerDetail: HeaderDetail = {
  profile: "/me.jpg",
  profileAlt: "Nice",
  subtitle: "Data Consultant",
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
    startDate: "2014-05",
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
    description: `
    • Solve daily ad-hoc requests from Business Development and Management teams by preparing and analyzing motor insurance data to support their requirements
    • Calculated and validated monthly motor sales agent's commissions, and negotiated results with sales supervisors and managers
    • Designed and implemented robust data pipelines and semi-automated sheets reducing daily manual tasks by 50–60%
    • Restore dbt cloud pipeline to achieve a job success rate of 90–95%, and save cost 50% monthly
    • Built and maintained interactive dashboards for management teams across Sales, Marketing, and Business Intelligence departments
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
      • Planned tasks for an agile workflow in two-week sprints with the project manager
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
    • Developed and designed the core business logic and database (MongoDB) for real estate management system using Express.js
    • Collaborated with the development team to brainstorm customer needs
    • Generated monthly reports on the number of estates and realty properties to help business teams conduct further analysis`,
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
  •  Collected raw TikTok data using a data scraping technique
  •  Preprocessed text data by removing punctuation, emojis, stopwords, non-English text, and applying lemmatization approach
  •  Implemented TF-IDF and PCA to transform text data into a distance matrix for machine learning models, improving feature extraction for training
  •  Built K-means, Hierarchical Clustering, and LDA topic modeling to categorize TikTok videos
  •  Selected the LDA model, as K-means and Hierarchical Clustering led to overfitting when visualizing clustering results
  •  Presented insights on the top three popular video categories: Entertainment, Social Media, and Humour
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
    • Explored data using statistical descriptive summaries and decomposition to identify trends and seasonal patterns
    • Built Regression, ETS, and ARIMA models with a single-batch time series dataset
    • Developed Auto ETS, Auto ARIMA, and a model selection strategy for 100-batch time series data
    • Implemented cross-validation to train Auto ETS and Auto ARIMA, utilizing parallel execution to reduce computation time (originally over an hour, reduced to 25.16 minutes)    
  `,
    skills: `
    Forecasting, Data Modeling, R (Programming Language), Analytical Skills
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
