/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { useState } from 'react';
import { 
  FileCheck, 
  Sparkles, 
  Settings, 
  User, 
  Eye, 
  Edit3,
  Download
} from 'lucide-react';
import { useResume } from './useResume';
import FormEditor from './components/FormEditor';
import LivePreview from './components/LivePreview';

export default function App() {
  const {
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
  } = useResume();

  // Mobile viewport tab toggle state
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#4A443F] flex flex-col font-sans antialiased">
      
      {/* Header bar - Hidden during print */}
      <header className="bg-white border-b border-[#E5E2D9] px-6 py-4 sticky top-0 z-50 shadow-xs no-print">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Brand logo */}
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#5D6D53] text-white shadow-xs flex items-center justify-center">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-md font-bold tracking-tight text-[#4A443F]">
                Resume<span className="text-[#A68A64]">Builder</span>
              </h1>
              <p className="text-[10px] text-[#8E867E] font-medium">ATS-Friendly Document Generator</p>
            </div>
          </div>

          {/* Quick info / Desktop hints */}
          <div className="hidden sm:flex items-center gap-2 text-xs text-[#8E867E] font-medium bg-[#FAF9F6] px-3.5 py-1.5 rounded-full border border-[#E5E2D9]">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span>All changes saved dynamically to local storage!</span>
          </div>
        </div>
      </header>

      {/* Responsive Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col gap-6 overflow-hidden">
        
        {/* Mobile Tab Switcther (Hidden on medium/large devices) */}
        <div className="flex md:hidden bg-[#F7F5F2] p-1 rounded-xl border border-[#E5E2D9] no-print self-center w-full max-w-sm shadow-inner">
          <button
            onClick={() => setActiveTab('edit')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'edit'
                ? 'bg-white text-[#4A443F] shadow-xs border border-[#E5E2D9]'
                : 'text-[#8E867E] hover:text-[#4A443F]'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            Edit Details
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'preview'
                ? 'bg-white text-[#4A443F] shadow-xs border border-[#E5E2D9]'
                : 'text-[#8E867E] hover:text-[#4A443F]'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Live Preview
          </button>
        </div>

        {/* Master Workspace Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch flex-1 min-h-[calc(100vh-160px)] md:h-[calc(100vh-140px)]">
          
          {/* EDITOR COLUMN - Hidden on mobile if live preview tab is active */}
          <div className={`flex flex-col h-full ${activeTab === 'edit' ? 'block' : 'hidden md:block'} no-print`}>
            <FormEditor
              resumeData={resumeData}
              updatePersonalInfo={updatePersonalInfo}
              updateSummary={updateSummary}
              addEducation={addEducation}
              updateEducation={updateEducation}
              deleteEducation={deleteEducation}
              addExperience={addExperience}
              updateExperience={updateExperience}
              deleteExperience={deleteExperience}
              addExperienceBullet={addExperienceBullet}
              updateExperienceBullet={updateExperienceBullet}
              deleteExperienceBullet={deleteExperienceBullet}
              addProject={addProject}
              updateProject={updateProject}
              deleteProject={deleteProject}
              addProjectBullet={addProjectBullet}
              updateProjectBullet={updateProjectBullet}
              deleteProjectBullet={deleteProjectBullet}
              addSkillCategory={addSkillCategory}
              updateSkillCategory={updateSkillCategory}
              deleteSkillCategory={deleteSkillCategory}
              addSkillItem={addSkillItem}
              deleteSkillItem={deleteSkillItem}
              updateSkillItem={updateSkillItem}
              setTemplate={setTemplate}
              setFontFamily={setFontFamily}
              setThemeColor={setThemeColor}
              loadSampleData={loadSampleData}
              clearAllData={clearAllData}
            />
          </div>

          {/* LIVE PREVIEW COLUMN - Hidden on mobile if edit tab is active */}
          <div className={`flex flex-col h-full ${activeTab === 'preview' ? 'block' : 'hidden md:block'} print:block print:w-full`}>
            <LivePreview resumeData={resumeData} />
          </div>

        </div>
      </main>
    </div>
  );
}
