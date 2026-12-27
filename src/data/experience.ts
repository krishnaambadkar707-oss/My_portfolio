export interface Internship {
  role: string
  company: string
  period: string
  type: string
  highlights: string[]
}

export interface Certification {
  title: string
  issuer: string
  date: string
  score?: string
}

export const internships: Internship[] = [
  {
    role: 'Machine Learning Intern',
    company: 'IncodeVision',
    period: '15 September 2026 – 14 October 2026',
    type: 'Educational internship · One month',
    highlights: [
      'Cleaned and prepared datasets and performed exploratory data analysis and visualization.',
      'Developed a Linear Regression model for predictive analysis.',
      'Built a Customer Churn Prediction model using machine learning techniques.',
      'Independently sourced datasets for the assigned work and completed the project tasks.',
    ],
  },
]

export const certifications: Certification[] = [
  {
    title: 'Data Science & ML – Certificate of Assessment',
    issuer: 'Zaalima Development Pvt. Ltd.',
    date: '20 December 2026',
    score: '49/50 (98%)',
  },
  {
    title: 'Python for Machine Learning',
    issuer: 'SWAYAM Plus, EduPyramids, SINE, IIT Bombay',
    date: 'October 2026',
    score: 'Score: 96%',
  },
  {
    title: 'AI Tools & Claude Workshop',
    issuer: 'be10x',
    date: 'August 2026',
  },
  {
    title: 'Internal Hackathon for Smart India Hackathon (SIH) 2026',
    issuer: 'Participant, Prof. Ram Meghe Institute of Technology & Research',
    date: 'September 2026',
  },
]

