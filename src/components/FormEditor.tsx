/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  User, 
  FileText, 
  Briefcase, 
  FolderGit, 
  GraduationCap, 
  Wrench, 
  Settings, 
  Plus, 
  Trash2, 
  PlusCircle, 
  Sparkles, 
  RotateCcw, 
  FileCheck,
  Eye,
  EyeOff
} from 'lucide-react';
import { 
  ResumeData, 
  TemplateType, 
  FontFamilyType 
} from '../types';

interface FormEditorProps {
  resumeData: ResumeData;
  updatePersonalInfo: (info: any) => void;
  updateSummary: (text: string) => void;
  addEducation: () => void;
  updateEducation: (id: string, updates: any) => void;
  deleteEducation: (id: string) => void;
  addExperience: () => void;
  updateExperience: (id: string, updates: any) => void;
  deleteExperience: (id: string) => void;
  addExperienceBullet: (expId: string) => void;
  updateExperienceBullet: (expId: string, index: number, text: string) => void;
  deleteExperienceBullet: (expId: string, index: number) => void;
  addProject: () => void;
  updateProject: (id: string, updates: any) => void;
  deleteProject: (id: string) => void;
  addProjectBullet: (projId: string) => void;
  updateProjectBullet: (projId: string, index: number, text: string) => void;
  deleteProjectBullet: (projId: string, index: number) => void;
  addSkillCategory: () => void;
  updateSkillCategory: (id: string, category: string) => void;
  deleteSkillCategory: (id: string) => void;
  addSkillItem: (categoryId: string, tag: string) => void;
  deleteSkillItem: (categoryId: string, index: number) => void;
  updateSkillItem: (categoryId: string, index: number, text: string) => void;
  setTemplate: (template: TemplateType) => void;
  setFontFamily: (font: FontFamilyType) => void;
  setThemeColor: (color: string) => void;
  loadSampleData: () => void;
  clearAllData: () => void;
}

const PRESET_COLORS = [
  '#5D6D53', // Sage Green (Theme Default)
  '#A68A64', // Warm Gold / Brass
  '#C87A53', // Terracotta
  '#D1A153', // Sand Gold
  '#2D2926', // Slate Charcoal
  '#705C53', // Muted Clay
  '#4A5D4E', // Forest Pine
  '#8C6A5C', // Warm Rust
];

export default function FormEditor({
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
}: FormEditorProps) {
  const [activeSection, setActiveSection] = useState<string | null>('personal');
  const [skillInputs, setSkillInputs] = useState<Record<string, string>>({});

  const toggleSection = (section: string) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const handleSkillInputKeyDown = (categoryId: string, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const value = skillInputs[categoryId] || '';
      if (value.trim()) {
        addSkillItem(categoryId, value.trim());
        setSkillInputs(prev => ({ ...prev, [categoryId]: '' }));
      }
    }
  };

  const handleAddSkillClick = (categoryId: string) => {
    const value = skillInputs[categoryId] || '';
    if (value.trim()) {
      addSkillItem(categoryId, value.trim());
      setSkillInputs(prev => ({ ...prev, [categoryId]: '' }));
    }
  };

  const { personalInfo, summary, education, experience, projects, skills, template, fontFamily, themeColor } = resumeData;

  return (
    <div className="flex flex-col h-full bg-white border border-[#E5E2D9] rounded-2xl shadow-xs overflow-hidden" id="form-editor-panel">
      {/* Panel Actions / Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E2D9] bg-[#F7F5F2] no-print">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#4A443F] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#5D6D53]" />
            Resume Content
          </h2>
          <p className="text-[11px] text-[#8E867E] font-medium mt-0.5">Edit elements on the left, see results on the right</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={loadSampleData}
            id="btn-load-sample"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#5D6D53] bg-white border border-[#E5E2D9] rounded-lg hover:bg-[#FAF9F6] transition-colors cursor-pointer"
            title="Load structured demo data"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Demo Data
          </button>
          <button
            onClick={clearAllData}
            id="btn-clear-all"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#8E867E] bg-white border border-[#E5E2D9] rounded-lg hover:bg-[#FAF9F6] transition-colors cursor-pointer"
            title="Clear all fields"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>
      </div>

      {/* Accordion Form Container */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 no-print select-none">
        {/* SECTION 1: Personal Info */}
        <div className="border border-gray-100 rounded-xl overflow-hidden shadow-xs transition-all duration-200">
          <button
            onClick={() => toggleSection('personal')}
            className={`w-full flex items-center justify-between px-5 py-4 text-left font-medium transition-colors ${
              activeSection === 'personal' ? 'bg-blue-50/30 text-blue-800' : 'bg-white hover:bg-gray-50 text-gray-700'
            }`}
          >
            <span className="flex items-center gap-3 font-semibold text-sm">
              <span className={`p-1.5 rounded-lg ${activeSection === 'personal' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                <User className="w-4 h-4" />
              </span>
              Personal Details
            </span>
            <span className="text-xs text-gray-400 font-normal">
              {activeSection === 'personal' ? 'Hide' : 'Expand'}
            </span>
          </button>

          {activeSection === 'personal' && (
            <div className="p-5 bg-white border-t border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Alex Rivera"
                  value={personalInfo.fullName}
                  onChange={e => updatePersonalInfo({ fullName: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Professional Title</label>
                <input
                  type="text"
                  placeholder="e.g. Full-Stack Software Engineer"
                  value={personalInfo.professionalTitle}
                  onChange={e => updatePersonalInfo({ professionalTitle: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. alex.rivera@example.com"
                  value={personalInfo.email}
                  onChange={e => updatePersonalInfo({ email: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Phone Number</label>
                <input
                  type="tel"
                  placeholder="e.g. +1 (555) 019-2834"
                  value={personalInfo.phone}
                  onChange={e => updatePersonalInfo({ phone: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Location (City, State)</label>
                <input
                  type="text"
                  placeholder="e.g. San Francisco, CA"
                  value={personalInfo.location}
                  onChange={e => updatePersonalInfo({ location: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">LinkedIn Profile Link</label>
                <input
                  type="text"
                  placeholder="e.g. linkedin.com/in/alexrivera"
                  value={personalInfo.linkedinUrl}
                  onChange={e => updatePersonalInfo({ linkedinUrl: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">GitHub Profile Link</label>
                <input
                  type="text"
                  placeholder="e.g. github.com/alexrivera"
                  value={personalInfo.githubUrl}
                  onChange={e => updatePersonalInfo({ githubUrl: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Portfolio Link</label>
                <input
                  type="text"
                  placeholder="e.g. alexrivera.dev"
                  value={personalInfo.portfolioUrl}
                  onChange={e => updatePersonalInfo({ portfolioUrl: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                />
              </div>
            </div>
          )}
        </div>

        {/* SECTION 2: Professional Summary */}
        <div className="border border-gray-100 rounded-xl overflow-hidden shadow-xs transition-all duration-200">
          <button
            onClick={() => toggleSection('summary')}
            className={`w-full flex items-center justify-between px-5 py-4 text-left font-medium transition-colors ${
              activeSection === 'summary' ? 'bg-blue-50/30 text-blue-800' : 'bg-white hover:bg-gray-50 text-gray-700'
            }`}
          >
            <span className="flex items-center gap-3 font-semibold text-sm">
              <span className={`p-1.5 rounded-lg ${activeSection === 'summary' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                <FileText className="w-4 h-4" />
              </span>
              Professional Summary
            </span>
            <span className="text-xs text-gray-400 font-normal">
              {activeSection === 'summary' ? 'Hide' : 'Expand'}
            </span>
          </button>

          {activeSection === 'summary' && (
            <div className="p-5 bg-white border-t border-gray-100">
              <div className="relative">
                <label className="block text-xs font-medium text-gray-600 mb-1.5">Summary Narrative</label>
                <textarea
                  rows={4}
                  maxLength={600}
                  placeholder="Write a concise narrative emphasizing your primary skills, achievements, and professional interests..."
                  value={summary}
                  onChange={e => updateSummary(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none font-sans"
                />
                <div className="flex justify-end mt-1">
                  <span className={`text-[10px] font-medium ${summary.length > 500 ? 'text-amber-600' : 'text-gray-400'}`}>
                    {summary.length} / 600 characters
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SECTION 3: Experience */}
        <div className="border border-gray-100 rounded-xl overflow-hidden shadow-xs transition-all duration-200">
          <button
            onClick={() => toggleSection('experience')}
            className={`w-full flex items-center justify-between px-5 py-4 text-left font-medium transition-colors ${
              activeSection === 'experience' ? 'bg-blue-50/30 text-blue-800' : 'bg-white hover:bg-gray-50 text-gray-700'
            }`}
          >
            <span className="flex items-center gap-3 font-semibold text-sm">
              <span className={`p-1.5 rounded-lg ${activeSection === 'experience' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                <Briefcase className="w-4 h-4" />
              </span>
              Experience / Internships
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-blue-600 font-medium">
              ({experience.length}) {activeSection === 'experience' ? 'Hide' : 'Expand'}
            </span>
          </button>

          {activeSection === 'experience' && (
            <div className="p-5 bg-white border-t border-gray-100 space-y-5">
              {experience.length === 0 ? (
                <div className="text-center py-6 border border-dashed border-gray-200 rounded-xl">
                  <p className="text-xs text-gray-400 mb-2">No work experiences added yet</p>
                  <button
                    onClick={addExperience}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add First Experience
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {experience.map((exp, idx) => (
                    <div key={exp.id} className="p-4 border border-gray-150 rounded-xl bg-gray-50/30 relative group/exp">
                      <button
                        onClick={() => deleteExperience(exp.id)}
                        className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover/exp:opacity-100 focus:opacity-100"
                        title="Delete this role"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <span className="inline-flex items-center justify-center text-[10px] font-bold bg-blue-100 text-blue-700 w-5 h-5 rounded-full mb-3">
                        {idx + 1}
                      </span>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-4">
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-500 mb-1">Role / Job Title</label>
                          <input
                            type="text"
                            placeholder="e.g. Software Engineer Intern"
                            value={exp.role}
                            onChange={e => updateExperience(exp.id, { role: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-500 mb-1">Company Name</label>
                          <input
                            type="text"
                            placeholder="e.g. Apex Core Solutions"
                            value={exp.company}
                            onChange={e => updateExperience(exp.id, { company: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-[11px] font-semibold text-gray-500 mb-1">Duration (e.g., Jun 2024 - Present)</label>
                          <input
                            type="text"
                            placeholder="e.g. May 2024 - Aug 2024"
                            value={exp.duration}
                            onChange={e => updateExperience(exp.id, { duration: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white"
                          />
                        </div>
                      </div>

                      {/* Bullet points CRUD */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="text-[11px] font-semibold text-gray-500">Key Contributions & Achievements</label>
                          <button
                            onClick={() => addExperienceBullet(exp.id)}
                            className="inline-flex items-center gap-1 text-[10px] text-blue-600 font-bold hover:underline"
                          >
                            <PlusCircle className="w-3 h-3" /> Add Achievement
                          </button>
                        </div>
                        
                        <div className="space-y-2">
                          {exp.bulletPoints.map((bullet, bulletIdx) => (
                            <div key={bulletIdx} className="flex gap-2 items-center">
                              <span className="text-gray-400 text-xs font-mono select-none">•</span>
                              <input
                                type="text"
                                placeholder="Describe a high-impact achievement (e.g. Improved API payload latency by 15%)"
                                value={bullet}
                                onChange={e => updateExperienceBullet(exp.id, bulletIdx, e.target.value)}
                                className="flex-1 px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                              />
                              <button
                                onClick={() => deleteExperienceBullet(exp.id, bulletIdx)}
                                className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                                title="Delete bullet"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={addExperience}
                    className="w-full py-2 border border-dashed border-blue-200 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold text-blue-600 hover:bg-blue-50 transition-colors bg-white shadow-xs"
                  >
                    <Plus className="w-4 h-4" /> Add Role
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* SECTION 4: Technical Projects */}
        <div className="border border-gray-100 rounded-xl overflow-hidden shadow-xs transition-all duration-200">
          <button
            onClick={() => toggleSection('projects')}
            className={`w-full flex items-center justify-between px-5 py-4 text-left font-medium transition-colors ${
              activeSection === 'projects' ? 'bg-blue-50/30 text-blue-800' : 'bg-white hover:bg-gray-50 text-gray-700'
            }`}
          >
            <span className="flex items-center gap-3 font-semibold text-sm">
              <span className={`p-1.5 rounded-lg ${activeSection === 'projects' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                <FolderGit className="w-4 h-4" />
              </span>
              Technical Projects
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-blue-600 font-medium">
              ({projects.length}) {activeSection === 'projects' ? 'Hide' : 'Expand'}
            </span>
          </button>

          {activeSection === 'projects' && (
            <div className="p-5 bg-white border-t border-gray-100 space-y-5">
              {projects.length === 0 ? (
                <div className="text-center py-6 border border-dashed border-gray-200 rounded-xl">
                  <p className="text-xs text-gray-400 mb-2">No projects added yet</p>
                  <button
                    onClick={addProject}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add First Project
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {projects.map((proj, idx) => (
                    <div key={proj.id} className="p-4 border border-gray-150 rounded-xl bg-gray-50/30 relative group/proj">
                      <button
                        onClick={() => deleteProject(proj.id)}
                        className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover/proj:opacity-100 focus:opacity-100"
                        title="Delete this project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <span className="inline-flex items-center justify-center text-[10px] font-bold bg-blue-100 text-blue-700 w-5 h-5 rounded-full mb-3">
                        {idx + 1}
                      </span>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-4">
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-500 mb-1">Project Title</label>
                          <input
                            type="text"
                            placeholder="e.g. TaskPulse Kanban Dashboard"
                            value={proj.title}
                            onChange={e => updateProject(proj.id, { title: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-500 mb-1">Tech Stack used (comma separated)</label>
                          <input
                            type="text"
                            placeholder="e.g. React, TypeScript, Tailwind"
                            value={proj.techStack}
                            onChange={e => updateProject(proj.id, { techStack: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-[11px] font-semibold text-gray-500 mb-1">Live/Repo Link (e.g., github.com/...)</label>
                          <input
                            type="text"
                            placeholder="e.g. github.com/user/project"
                            value={proj.links}
                            onChange={e => updateProject(proj.id, { links: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white"
                          />
                        </div>
                      </div>

                      {/* Bullet points CRUD */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="text-[11px] font-semibold text-gray-500">Project Highlights & Impact</label>
                          <button
                            onClick={() => addProjectBullet(proj.id)}
                            className="inline-flex items-center gap-1 text-[10px] text-blue-600 font-bold hover:underline"
                          >
                            <PlusCircle className="w-3 h-3" /> Add Highlight
                          </button>
                        </div>
                        
                        <div className="space-y-2">
                          {proj.bulletPoints.map((bullet, bulletIdx) => (
                            <div key={bulletIdx} className="flex gap-2 items-center">
                              <span className="text-gray-400 text-xs font-mono select-none">•</span>
                              <input
                                type="text"
                                placeholder="Describe a structural detail (e.g. Developed AST parser scanning module bindings)"
                                value={bullet}
                                onChange={e => updateProjectBullet(proj.id, bulletIdx, e.target.value)}
                                className="flex-1 px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                              />
                              <button
                                onClick={() => deleteProjectBullet(proj.id, bulletIdx)}
                                className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
                                title="Delete bullet"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={addProject}
                    className="w-full py-2 border border-dashed border-blue-200 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold text-blue-600 hover:bg-blue-50 transition-colors bg-white shadow-xs"
                  >
                    <Plus className="w-4 h-4" /> Add Project
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* SECTION 5: Education */}
        <div className="border border-gray-100 rounded-xl overflow-hidden shadow-xs transition-all duration-200">
          <button
            onClick={() => toggleSection('education')}
            className={`w-full flex items-center justify-between px-5 py-4 text-left font-medium transition-colors ${
              activeSection === 'education' ? 'bg-blue-50/30 text-blue-800' : 'bg-white hover:bg-gray-50 text-gray-700'
            }`}
          >
            <span className="flex items-center gap-3 font-semibold text-sm">
              <span className={`p-1.5 rounded-lg ${activeSection === 'education' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                <GraduationCap className="w-4 h-4" />
              </span>
              Education
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-blue-600 font-medium">
              ({education.length}) {activeSection === 'education' ? 'Hide' : 'Expand'}
            </span>
          </button>

          {activeSection === 'education' && (
            <div className="p-5 bg-white border-t border-gray-100 space-y-5">
              {education.length === 0 ? (
                <div className="text-center py-6 border border-dashed border-gray-200 rounded-xl">
                  <p className="text-xs text-gray-400 mb-2">No education records added yet</p>
                  <button
                    onClick={addEducation}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Education
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {education.map((edu, idx) => (
                    <div key={edu.id} className="p-4 border border-gray-150 rounded-xl bg-gray-50/30 relative group/edu">
                      <button
                        onClick={() => deleteEducation(edu.id)}
                        className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover/edu:opacity-100 focus:opacity-100"
                        title="Delete this record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <span className="inline-flex items-center justify-center text-[10px] font-bold bg-blue-100 text-blue-700 w-5 h-5 rounded-full mb-3">
                        {idx + 1}
                      </span>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-500 mb-1">Degree / Certification</label>
                          <input
                            type="text"
                            placeholder="e.g. B.S. in Computer Science"
                            value={edu.degree}
                            onChange={e => updateEducation(edu.id, { degree: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-500 mb-1">Institution / School</label>
                          <input
                            type="text"
                            placeholder="e.g. Stanford University"
                            value={edu.institution}
                            onChange={e => updateEducation(edu.id, { institution: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-500 mb-1">Graduation Year / Range</label>
                          <input
                            type="text"
                            placeholder="e.g. May 2026 or 2022 - 2026"
                            value={edu.graduationYear}
                            onChange={e => updateEducation(edu.id, { graduationYear: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-gray-500 mb-1">GPA / Score (Optional)</label>
                          <input
                            type="text"
                            placeholder="e.g. 3.92 / 4.00"
                            value={edu.gpa}
                            onChange={e => updateEducation(edu.id, { gpa: e.target.value })}
                            className="w-full px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={addEducation}
                    className="w-full py-2 border border-dashed border-blue-200 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold text-blue-600 hover:bg-blue-50 transition-colors bg-white shadow-xs"
                  >
                    <Plus className="w-4 h-4" /> Add Education
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* SECTION 6: Skills */}
        <div className="border border-gray-100 rounded-xl overflow-hidden shadow-xs transition-all duration-200">
          <button
            onClick={() => toggleSection('skills')}
            className={`w-full flex items-center justify-between px-5 py-4 text-left font-medium transition-colors ${
              activeSection === 'skills' ? 'bg-blue-50/30 text-blue-800' : 'bg-white hover:bg-gray-50 text-gray-700'
            }`}
          >
            <span className="flex items-center gap-3 font-semibold text-sm">
              <span className={`p-1.5 rounded-lg ${activeSection === 'skills' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                <Wrench className="w-4 h-4" />
              </span>
              Skills & Expertise
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-blue-600 font-medium">
              ({skills.length}) {activeSection === 'skills' ? 'Hide' : 'Expand'}
            </span>
          </button>

          {activeSection === 'skills' && (
            <div className="p-5 bg-white border-t border-gray-100 space-y-5">
              {skills.length === 0 ? (
                <div className="text-center py-6 border border-dashed border-gray-200 rounded-xl">
                  <p className="text-xs text-gray-400 mb-2">No skill categories added yet</p>
                  <button
                    onClick={addSkillCategory}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Category
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {skills.map((cat, idx) => (
                    <div key={cat.id} className="p-4 border border-gray-150 rounded-xl bg-gray-50/30 relative group/skill">
                      <button
                        onClick={() => deleteSkillCategory(cat.id)}
                        className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover/skill:opacity-100 focus:opacity-100"
                        title="Delete category"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="mb-3 pr-8">
                        <label className="block text-[11px] font-semibold text-gray-500 mb-1">Category Name</label>
                        <input
                          type="text"
                          placeholder="e.g. Languages or Frontend Frameworks"
                          value={cat.category}
                          onChange={e => updateSkillCategory(cat.id, e.target.value)}
                          className="w-full px-2.5 py-1.5 text-xs font-medium border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                        />
                      </div>

                      {/* Tags display & tag adder */}
                      <div className="space-y-2">
                        <label className="block text-[11px] font-semibold text-gray-500">Skills / Keywords</label>
                        
                        {/* Render existing tags */}
                        <div className="flex flex-wrap gap-1.5 mb-2.5">
                          {cat.items.length === 0 ? (
                            <span className="text-[10px] text-gray-400 italic">No tags. Type and press Enter below.</span>
                          ) : (
                            cat.items.map((item, tagIdx) => (
                              <span 
                                key={tagIdx} 
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-xs border border-blue-100/60 font-medium group/tag"
                              >
                                {item}
                                <button 
                                  onClick={() => deleteSkillItem(cat.id, tagIdx)}
                                  className="text-blue-400 hover:text-red-500 font-bold ml-0.5 focus:outline-none text-[10px]"
                                >
                                  ×
                                </button>
                              </span>
                            ))
                          )}
                        </div>

                        {/* Input to add tag */}
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Add tag (e.g. TypeScript) and press Enter"
                            value={skillInputs[cat.id] || ''}
                            onChange={e => setSkillInputs(prev => ({ ...prev, [cat.id]: e.target.value }))}
                            onKeyDown={e => handleSkillInputKeyDown(cat.id, e)}
                            className="flex-1 px-2.5 py-1.5 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                          />
                          <button
                            onClick={() => handleAddSkillClick(cat.id)}
                            className="px-3 py-1.5 text-xs font-semibold text-blue-600 bg-white border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors"
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  <button
                    onClick={addSkillCategory}
                    className="w-full py-2 border border-dashed border-blue-200 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold text-blue-600 hover:bg-blue-50 transition-colors bg-white shadow-xs"
                  >
                    <Plus className="w-4 h-4" /> Add Skill Category
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* SECTION 7: Style & Template Config */}
        <div className="border border-gray-100 rounded-xl overflow-hidden shadow-xs transition-all duration-200">
          <button
            onClick={() => toggleSection('settings')}
            className={`w-full flex items-center justify-between px-5 py-4 text-left font-medium transition-colors ${
              activeSection === 'settings' ? 'bg-blue-50/30 text-blue-800' : 'bg-white hover:bg-gray-50 text-gray-700'
            }`}
          >
            <span className="flex items-center gap-3 font-semibold text-sm">
              <span className={`p-1.5 rounded-lg ${activeSection === 'settings' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                <Settings className="w-4 h-4" />
              </span>
              Template & Theme Options
            </span>
            <span className="text-xs text-gray-400 font-normal">
              Customize Layout
            </span>
          </button>

          {activeSection === 'settings' && (
            <div className="p-5 bg-white border-t border-gray-100 space-y-5">
              {/* Layout switching */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-2">Athetic Template Layout</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setTemplate('classic')}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                      template === 'classic' 
                        ? 'border-blue-600 bg-blue-50/20 shadow-xs' 
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-xs font-semibold text-gray-800">Classic Minimalist</span>
                    <span className="text-[10px] text-gray-500 mt-1">Single-column, elegant serif typography, clean alignment.</span>
                  </button>
                  <button
                    onClick={() => setTemplate('modern')}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all ${
                      template === 'modern' 
                        ? 'border-blue-600 bg-blue-50/20 shadow-xs' 
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-xs font-semibold text-gray-800">Modern Tech</span>
                    <span className="text-[10px] text-gray-500 mt-1">Slick borders, sidebar grouping, modern colored accent lines.</span>
                  </button>
                </div>
              </div>

              {/* Font Family selection */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-2">Typography Pairings</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['sans', 'serif', 'mono'] as FontFamilyType[]).map(font => (
                    <button
                      key={font}
                      onClick={() => setFontFamily(font)}
                      className={`py-2 px-3 rounded-lg border text-xs font-medium capitalize transition-all ${
                        fontFamily === font 
                          ? 'border-blue-600 bg-blue-50/10 text-blue-700' 
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      {font === 'sans' && <span className="font-sans">Inter Sans</span>}
                      {font === 'serif' && <span className="font-serif">Playfair Serif</span>}
                      {font === 'mono' && <span className="font-mono">JetBrains Mono</span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Accent Color picker (Only for Modern template, but can show for both) */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-2">
                  Theme Accent Color <span className="text-[10px] text-gray-400 font-normal">(Used in Modern layout)</span>
                </label>
                <div className="flex flex-wrap gap-2 items-center">
                  {PRESET_COLORS.map(color => (
                    <button
                      key={color}
                      onClick={() => setThemeColor(color)}
                      style={{ backgroundColor: color }}
                      className={`w-6 h-6 rounded-full border transition-transform ${
                        themeColor === color 
                          ? 'scale-120 ring-2 ring-offset-2 ring-blue-500 border-white' 
                          : 'border-transparent hover:scale-110'
                      }`}
                      title={color}
                    />
                  ))}
                  {/* Custom Hex Color Picker input */}
                  <div className="relative flex items-center ml-1 border border-gray-200 rounded-lg p-1 bg-gray-50">
                    <input
                      type="color"
                      value={themeColor}
                      onChange={e => setThemeColor(e.target.value)}
                      className="w-5 h-5 border-0 rounded-md cursor-pointer outline-none bg-transparent"
                    />
                    <input
                      type="text"
                      value={themeColor.toUpperCase()}
                      onChange={e => setThemeColor(e.target.value)}
                      className="w-16 text-[10px] text-gray-600 font-mono text-center border-0 bg-transparent focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
