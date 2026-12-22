export const profile = {
  name: 'Valle Ramesh',
  role: 'AI/ML Engineer',
  intro: 'AI/ML Engineer focused on Machine Learning, Deep Learning, NLP and Generative AI.',
  location: 'India',
  email: 'rmshvalle@gmail.com',
  github: 'https://github.com/rameshworkmail111-stack',
  linkedin: 'https://www.linkedin.com/in/ramesh-valle-3ba741378/',
}

export const projects = [
  {
    number: '01', category: 'NLP · TRANSFER LEARNING', title: 'Context-Aware Toxic Comment Detection',
    description: 'Compared deep-learning architectures with DistilBERT transfer learning to identify toxic online comments, with attention to class imbalance and data leakage control.',
    stack: ['Python', 'PyTorch', 'DistilBERT', 'Hugging Face'],
    outcome: 'Model comparison across ANN, CNN, recurrent and transformer-based approaches.', accent: 'violet',
  },
  {
    number: '02', category: 'AI AGENTS · SUPPLY CHAIN', title: 'CARGO AI — Shipment Risk Intelligence',
    description: 'A multi-agent concept for identifying supply-chain disruption signals and assessing shipment risk to support more informed operational decisions.',
    stack: ['Python', 'AI Agents', 'Risk Analysis', 'APIs'],
    outcome: 'Agent-oriented architecture with pre-checks and focused specialist agents.', accent: 'blue',
  },
  {
    number: '03', category: 'HEALTHCARE · FORECASTING', title: 'MediNexus AI — CareFlow',
    description: 'Hospital demand and capacity intelligence concept for operational planning across beds, staffing and OPD capacity, with human approval of recommendations.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'ML Forecasting'],
    outcome: 'Human-in-the-loop planning support; not a clinical diagnosis system.', accent: 'cyan',
  },
  {
    number: '04', category: 'DATA · BUSINESS INTELLIGENCE', title: 'Telecom Customer Intelligence',
    description: 'Customer and retention analytics workflow using a large JSONL dataset, SQL, Python and Power BI to organize churn-related KPIs and customer insights.',
    stack: ['Python', 'MySQL', 'Power BI', 'Pandas'],
    outcome: 'KPI-led analysis across churn, plan types, contracts and satisfaction.', accent: 'amber',
  },
  {
    number: '05', category: 'NLP · CLASSIFICATION', title: 'Fake News Detection',
    description: 'Text classification project using TF-IDF features and traditional machine-learning baselines to distinguish real and fake news articles.',
    stack: ['Python', 'Scikit-learn', 'TF-IDF', 'NLP'],
    outcome: 'Evaluated Logistic Regression and Multinomial Naive Bayes baselines.', accent: 'rose',
  },
  {
    number: '06', category: 'BACKEND · AI APPLICATION', title: 'Supporting Agent',
    description: 'An AI-powered IT employee support system foundation, structured as a FastAPI service with modular routes for employees, devices, tickets and escalations.',
    stack: ['Python', 'FastAPI', 'REST APIs', 'Pydantic'],
    outcome: 'Modular API foundation with initial synthetic seed data.', accent: 'green',
  },
  {
    number: '07', category: 'FULL-STACK · MERN', title: 'Dev-Tinder',
    description: 'A full-stack developer-matching application with secure authentication and a responsive Tinder-style interface.',
    stack: ['React', 'Redux', 'Node.js', 'Express.js', 'MongoDB'],
    outcome: 'JWT authentication, protected routes, cookie-based sessions and paginated APIs.', accent: 'rose',
  },
  {
    number: '08', category: 'FRONTEND · MOVIE DISCOVERY', title: 'Netflix-GPT',
    description: 'A React-based movie discovery and streaming-style interface with real-time listings, a dynamic trailer homepage and reusable UI components.',
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Redux'],
    outcome: 'Integrated external movie APIs, authentication flows and a trailer player.', accent: 'blue',
  },
  {
    number: '09', category: 'FRONTEND · E-COMMERCE', title: 'Food Ordering Application',
    description: 'A responsive food-ordering interface featuring restaurant listings, menus, collapsible categories, cart management and favourites.',
    stack: ['React', 'Redux Toolkit', 'Tailwind CSS', 'React Router'],
    outcome: 'Reusable UI components and API integration using custom hooks.', accent: 'amber',
  },
  {
    number: '10', category: 'FRONTEND · WEATHER', title: 'Weather Forecast Application',
    description: 'A responsive weather dashboard that retrieves current conditions and multi-day forecasts through an external API.',
    stack: ['React', 'JavaScript', 'REST API', 'CSS'],
    outcome: 'City search, unit toggle and interactive weather indicators.', accent: 'cyan',
  },
]

export const skillGroups = [
  { title: 'Programming Languages', items: ['Python', 'JavaScript', 'SQL'] },
  { title: 'Frontend Development', items: ['HTML', 'CSS', 'React.js', 'Redux', 'Redux Toolkit', 'Tailwind CSS', 'Bootstrap'] },
  { title: 'Backend & Databases', items: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'REST APIs'] },
  { title: 'Data & Analytics', items: ['NumPy', 'Pandas', 'Power BI', 'DAX', 'Power Query', 'EDA'] },
  { title: 'Machine Learning', items: ['Scikit-learn', 'Regression', 'Classification', 'Clustering', 'Feature Engineering', 'Model Evaluation', 'Hyperparameter Tuning'] },
  { title: 'Deep Learning & NLP', items: ['ANN', 'CNN', 'RNN / LSTM / GRU', 'PyTorch', 'TensorFlow', 'Transformers', 'BERT / DistilBERT', 'Hugging Face'] },
  { title: 'AI Engineering & Tools', items: ['FastAPI', 'LangChain', 'LangGraph', 'ChromaDB', 'MLflow', 'Git & GitHub', 'VS Code', 'Postman', 'Jupyter'] },
]

export const milestones = [
  { period: 'NOV 2023 – FEB 2024', title: 'Frontend Developer Intern', organization: 'TechNook', detail: 'Worked on a Weather Forecast Application, building a responsive dashboard with reusable components, integrating the OpenWeather API, handling asynchronous data and errors, and implementing city search and Celsius–Fahrenheit toggle.' },
  { period: 'CURRENT', title: 'AI/ML Engineering Track', organization: 'Calibo AI Academy', detail: 'Structured training across machine learning, deep learning, NLP, transformers and practical AI/ML project development.' },
  { period: 'PROJECT-BASED LEARNING', title: 'Applied AI, Data & Full-Stack Projects', organization: 'Academic and personal projects', detail: 'Building project experience across model development, data analytics, AI application architecture and full-stack web development.' },
]

export const education = [
  { period: '2020 – 2024', institution: 'Parul University', qualification: 'Bachelor of Technology · Computer Science and Engineering', score: 'CGPA: 7.94/10', location: 'Vadodara, Gujarat' },
  { period: '2018 – 2020', institution: 'Sarada Engineering College', qualification: 'Intermediate (MPC)', score: 'CGPA: 8.78/10', location: 'Vijayawada, Andhra Pradesh' },
  { period: '2018', institution: 'Bhashyam High School', qualification: 'Secondary School Certificate (SSC)', score: 'CGPA: 9.8/10', location: 'Vijayawada, Andhra Pradesh' },
]

export const certifications = [
  { issuer: 'NPTEL · 2024', name: 'Introduction to Internet of Things' },
  { issuer: 'Microsoft', name: 'Azure Certification · AZ-900' },
]
