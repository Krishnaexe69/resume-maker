/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PersonalInfo {
  fullName: string;
  professionalTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  githubUrl: string;
  portfolioUrl: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  graduationYear: string;
  gpa: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  bulletPoints: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  techStack: string;
  links: string;
  bulletPoints: string[];
}

export interface SkillCategory {
  id: string;
  category: string;
  items: string[];
}

export type TemplateType = 'classic' | 'modern';
export type FontFamilyType = 'sans' | 'serif' | 'mono';

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillCategory[];
  template: TemplateType;
  fontFamily: FontFamilyType;
  themeColor: string; // Used for modern tech accent colors
}

export const INITIAL_RESUME_DATA: ResumeData = {
  personalInfo: {
    fullName: "Alex Rivera",
    professionalTitle: "Full-Stack Software Engineer",
    email: "alex.rivera@example.com",
    phone: "+1 (555) 019-2834",
    location: "San Francisco, CA",
    linkedinUrl: "linkedin.com/in/alex-rivera-dev",
    githubUrl: "github.com/alexrivera",
    portfolioUrl: "alexrivera.dev"
  },
  summary: "Detail-oriented Software Engineering student with 2+ years of hands-on experience building full-stack web applications. Skilled in React, TypeScript, Node.js, and cloud orchestration. Passionate about developing scalable, high-performance web systems and creating highly accessible, interactive user experiences.",
  education: [
    {
      id: "edu-1",
      degree: "B.S. in Computer Science & Engineering",
      institution: "California State University",
      graduationYear: "Expected May 2027",
      gpa: "3.85 / 4.00"
    },
    {
      id: "edu-2",
      degree: "High School Diploma (AP STEM Scholar)",
      institution: "Oakridge Science Academy",
      graduationYear: "Graduated May 2023",
      gpa: "4.00 / 4.00"
    }
  ],
  experience: [
    {
      id: "exp-1",
      role: "Software Engineering Intern",
      company: "Apex Core Technologies",
      duration: "Jun 2025 - Present",
      bulletPoints: [
        "Architected and implemented modular dashboard components using React and TypeScript, improving page load performance by 25%.",
        "Engineered secure server-side proxy handlers with Express to hide API keys, resolving vulnerability issues and optimizing data flow.",
        "Collaborated in an agile team of 5 engineers to perform daily standups, review pull requests, and deploy code updates to production."
      ]
    },
    {
      id: "exp-2",
      role: "Front-End Developer & Peer Tutor",
      company: "University CS Department",
      duration: "Sep 2024 - May 2025",
      bulletPoints: [
        "Designed and maintained the department's student portal website, achieving WCAG 2.1 AA accessibility compliance.",
        "Mentored over 45 undergraduate students in fundamental data structures, algorithms, and web development practices."
      ]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "TaskPulse - Collaborative Kanban Platform",
      techStack: "React, Tailwind CSS, TypeScript, localStorage",
      links: "github.com/alexrivera/taskpulse",
      bulletPoints: [
        "Created an offline-first workspace management tool enabling concurrent column dragging, tag-based filtering, and visual progress metrics.",
        "Engineered smooth 60fps card transition states utilizing Framer Motion layout animations."
      ]
    },
    {
      id: "proj-2",
      title: "OmniSearch - Semantic Code Directory",
      techStack: "TypeScript, Node.js, AST Parsers, Tailwind",
      links: "github.com/alexrivera/omnisearch",
      bulletPoints: [
        "Developed a CLI tool and web indexer that parses TypeScript modules and extracts symbol relationships, compiling interactive architectural dependency trees.",
        "Configured robust recursive file watchers with native Node.js buffers to handle real-time directory synchronization."
      ]
    }
  ],
  skills: [
    {
      id: "sk-1",
      category: "Languages",
      items: ["TypeScript", "JavaScript", "Python", "SQL", "HTML/CSS"]
    },
    {
      id: "sk-2",
      category: "Frameworks & Tools",
      items: ["React", "Vite", "Tailwind CSS", "Express.js", "Node.js", "Git", "GitHub Actions"]
    },
    {
      id: "sk-3",
      category: "Developer Concepts",
      items: ["RESTful APIs", "Agile Methodologies", "Object-Oriented Design", "CI/CD Pipelines", "UI Accessibility"]
    }
  ],
  template: "modern",
  fontFamily: "sans",
  themeColor: "#5D6D53" // Sage Green default
};
