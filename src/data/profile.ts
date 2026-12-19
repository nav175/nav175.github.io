const resumeUrl = `${import.meta.env.BASE_URL}assets/pdf/Navjot-Resume.pdf`

export const profile = {
  name: 'Navjot Singh',
  school: 'Simon Fraser University',
  location: 'Surrey, British Columbia, Canada',
  email: 'nsn8@sfu.ca',
  spokenLanguages: ['English', 'Punjabi', 'Hindi'],
  nextRole: {
    title: 'Incoming Business Data Analyst',
    org: 'SFU i2I Research & Innovation Institute, Spring 2027',
  },
  links: {
    github: 'https://github.com/nav175',
    linkedin: 'https://www.linkedin.com/in/navjot-s',
    devpost: 'https://devpost.com/nav175',
    resume: resumeUrl,
  },
} as const
