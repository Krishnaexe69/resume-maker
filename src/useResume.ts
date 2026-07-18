/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  ResumeData, 
  INITIAL_RESUME_DATA, 
  PersonalInfo, 
  EducationItem, 
  ExperienceItem, 
  ProjectItem, 
  SkillCategory, 
  TemplateType, 
  FontFamilyType 
} from './types';

const STORAGE_KEY = 'resume_builder_data_v1';

export function useResume() {
  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Error loading resume from localStorage:', e);
    }
    return INITIAL_RESUME_DATA;
  });

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
    } catch (e) {
      console.error('Error saving resume to localStorage:', e);
    }
  }, [resumeData]);

  // Actions
  const updatePersonalInfo = (info: Partial<PersonalInfo>) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, ...info }
    }));
  };

  const updateSummary = (text: string) => {
    setResumeData(prev => ({
      ...prev,
      summary: text
    }));
  };

  // Education CRUD
  const addEducation = () => {
    const newItem: EducationItem = {
      id: `edu-${Date.now()}`,
      degree: '',
      institution: '',
      graduationYear: '',
      gpa: ''
    };
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, newItem]
    }));
  };

  const updateEducation = (id: string, updates: Partial<EducationItem>) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(item => 
        item.id === id ? { ...item, ...updates } : item
      )
    }));
  };

  const deleteEducation = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(item => item.id !== id)
    }));
  };

  // Experience CRUD
  const addExperience = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      role: '',
      company: '',
      duration: '',
      bulletPoints: ['']
    };
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, newItem]
    }));
  };

  const updateExperience = (id: string, updates: Partial<ExperienceItem>) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(item => 
        item.id === id ? { ...item, ...updates } : item
      )
    }));
  };

  const deleteExperience = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(item => item.id !== id)
    }));
  };

  const addExperienceBullet = (expId: string) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(item => {
        if (item.id === expId) {
          return {
            ...item,
            bulletPoints: [...item.bulletPoints, '']
          };
        }
        return item;
      })
    }));
  };

  const updateExperienceBullet = (expId: string, index: number, text: string) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(item => {
        if (item.id === expId) {
          const newBullets = [...item.bulletPoints];
          newBullets[index] = text;
          return { ...item, bulletPoints: newBullets };
        }
        return item;
      })
    }));
  };

  const deleteExperienceBullet = (expId: string, index: number) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(item => {
        if (item.id === expId) {
          // Keep at least one bullet if possible, but allow empty strings
          const newBullets = item.bulletPoints.filter((_, idx) => idx !== index);
          return {
            ...item,
            bulletPoints: newBullets.length > 0 ? newBullets : ['']
          };
        }
        return item;
      })
    }));
  };

  // Projects CRUD
  const addProject = () => {
    const newItem: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: '',
      techStack: '',
      links: '',
      bulletPoints: ['']
    };
    setResumeData(prev => ({
      ...prev,
      projects: [...prev.projects, newItem]
    }));
  };

  const updateProject = (id: string, updates: Partial<ProjectItem>) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(item => 
        item.id === id ? { ...item, ...updates } : item
      )
    }));
  };

  const deleteProject = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(item => item.id !== id)
    }));
  };

  const addProjectBullet = (projId: string) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(item => {
        if (item.id === projId) {
          return {
            ...item,
            bulletPoints: [...item.bulletPoints, '']
          };
        }
        return item;
      })
    }));
  };

  const updateProjectBullet = (projId: string, index: number, text: string) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(item => {
        if (item.id === projId) {
          const newBullets = [...item.bulletPoints];
          newBullets[index] = text;
          return { ...item, bulletPoints: newBullets };
        }
        return item;
      })
    }));
  };

  const deleteProjectBullet = (projId: string, index: number) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(item => {
        if (item.id === projId) {
          const newBullets = item.bulletPoints.filter((_, idx) => idx !== index);
          return {
            ...item,
            bulletPoints: newBullets.length > 0 ? newBullets : ['']
          };
        }
        return item;
      })
    }));
  };

  // Skills CRUD
  const addSkillCategory = () => {
    const newItem: SkillCategory = {
      id: `sk-${Date.now()}`,
      category: '',
      items: []
    };
    setResumeData(prev => ({
      ...prev,
      skills: [...prev.skills, newItem]
    }));
  };

  const updateSkillCategory = (id: string, categoryName: string) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map(item => 
        item.id === id ? { ...item, category: categoryName } : item
      )
    }));
  };

  const deleteSkillCategory = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(item => item.id !== id)
    }));
  };

  const addSkillItem = (categoryId: string, tag: string) => {
    if (!tag.trim()) return;
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map(item => {
        if (item.id === categoryId) {
          // Avoid duplicate tags
          if (item.items.includes(tag.trim())) return item;
          return {
            ...item,
            items: [...item.items, tag.trim()]
          };
        }
        return item;
      })
    }));
  };

  const deleteSkillItem = (categoryId: string, index: number) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map(item => {
        if (item.id === categoryId) {
          return {
            ...item,
            items: item.items.filter((_, idx) => idx !== index)
          };
        }
        return item;
      })
    }));
  };

  const updateSkillItem = (categoryId: string, index: number, text: string) => {
    if (!text.trim()) return;
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map(item => {
        if (item.id === categoryId) {
          const newItems = [...item.items];
          newItems[index] = text.trim();
          return { ...item, items: newItems };
        }
        return item;
      })
    }));
  };

  // Styling & Templates
  const setTemplate = (template: TemplateType) => {
    setResumeData(prev => ({ ...prev, template }));
  };

  const setFontFamily = (font: FontFamilyType) => {
    setResumeData(prev => ({ ...prev, fontFamily: font }));
  };

  const setThemeColor = (color: string) => {
    setResumeData(prev => ({ ...prev, themeColor: color }));
  };

  // Reset Actions
  const loadSampleData = () => {
    setResumeData(INITIAL_RESUME_DATA);
  };

  const clearAllData = () => {
    setResumeData({
      personalInfo: {
        fullName: '',
        professionalTitle: '',
        email: '',
        phone: '',
        location: '',
        linkedinUrl: '',
        githubUrl: '',
        portfolioUrl: ''
      },
      summary: '',
      education: [],
      experience: [],
      projects: [],
      skills: [],
      template: 'modern',
      fontFamily: 'sans',
      themeColor: '#2563eb'
    });
  };

  return {
    resumeData,
    updatePersonalInfo,
    updateSummary,
    addEducation,
    updateEducation,
    deleteEducation,
    addExperience,
    updateExperience,
    deleteExperience,
    addExperienceBullet,
    updateExperienceBullet,
    deleteExperienceBullet,
    addProject,
    updateProject,
    deleteProject,
    addProjectBullet,
    updateProjectBullet,
    deleteProjectBullet,
    addSkillCategory,
    updateSkillCategory,
    deleteSkillCategory,
    addSkillItem,
    deleteSkillItem,
    updateSkillItem,
    setTemplate,
    setFontFamily,
    setThemeColor,
    loadSampleData,
    clearAllData
  };
}
