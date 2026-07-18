/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Globe, 
  Printer, 
  Download, 
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { ResumeData } from '../types';

interface LivePreviewProps {
  resumeData: ResumeData;
}

export default function LivePreview({ resumeData }: LivePreviewProps) {
  const resumeRef = useRef<HTMLDivElement>(null);

  const { personalInfo, summary, education, experience, projects, skills, template, fontFamily, themeColor } = resumeData;

  // Font family class mapper
  const getFontClass = () => {
    switch (fontFamily) {
      case 'serif': return 'font-serif';
      case 'mono': return 'font-mono';
      case 'sans':
      default:
        return 'font-sans';
    }
  };

  // Safe print execution
  const handlePrint = () => {
    window.print();
  };

  const hasContactInfo = 
    personalInfo.email || 
    personalInfo.phone || 
    personalInfo.location || 
    personalInfo.linkedinUrl || 
    personalInfo.githubUrl || 
    personalInfo.portfolioUrl;

  return (
    <div className="flex flex-col h-full bg-[#FAF9F6] rounded-2xl overflow-hidden shadow-xs border border-[#E5E2D9]" id="resume-preview-panel">
      {/* Top action bar */}
      <div className="flex items-center justify-between px-6 py-4 bg-[#F7F5F2] border-b border-[#E5E2D9] no-print">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#4A443F] flex items-center gap-2">
            <Printer className="w-4 h-4 text-[#5D6D53]" />
            Live Preview (Letter Spec)
          </h2>
          <p className="text-[11px] text-[#8E867E] font-medium mt-0.5">ATS-ready selectable vector text</p>
        </div>
        <button
          onClick={handlePrint}
          id="btn-print-resume"
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-[#5D6D53] hover:bg-[#4E5C45] active:bg-[#3F4B37] rounded-lg shadow-xs hover:shadow-sm transition-all cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Print / Export PDF
        </button>
      </div>

      {/* Sheet Simulation Container */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 flex justify-center bg-[#FAF9F6] print:p-0 print:bg-white select-text">
        <div 
          ref={resumeRef}
          id="resume-a4-sheet"
          className={`print-container bg-white w-full max-w-[816px] min-h-[1056px] shadow-xs md:shadow-sm border border-[#E5E2D9] print:border-0 rounded-lg md:rounded-xl p-8 md:p-10 text-gray-800 select-text leading-relaxed relative ${getFontClass()}`}
          style={{ 
            fontFamily: fontFamily === 'sans' ? '"Inter", sans-serif' : fontFamily === 'serif' ? '"Playfair Display", serif' : '"JetBrains Mono", monospace'
          }}
        >
          {/* ========================================================= */}
          {/* TEMPLATE A: CLASSIC MINIMALIST LAYOUT                     */}
          {/* ========================================================= */}
          {template === 'classic' && (
            <div className="space-y-6">
              {/* Header block (Centered name & summary stats) */}
              <div className="text-center pb-4 border-b border-gray-200">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 leading-tight">
                  {personalInfo.fullName || "Your Full Name"}
                </h1>
                {personalInfo.professionalTitle && (
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mt-1">
                    {personalInfo.professionalTitle}
                  </p>
                )}

                {/* Contact Info Row */}
                {hasContactInfo && (
                  <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-gray-500 mt-3 font-medium">
                    {personalInfo.email && (
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 h-3 text-gray-400" />
                        <a href={`mailto:${personalInfo.email}`} className="hover:underline">{personalInfo.email}</a>
                      </span>
                    )}
                    {personalInfo.phone && (
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-gray-400" />
                        <span>{personalInfo.phone}</span>
                      </span>
                    )}
                    {personalInfo.location && (
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        <span>{personalInfo.location}</span>
                      </span>
                    )}
                    {personalInfo.linkedinUrl && (
                      <span className="flex items-center gap-1">
                        <Linkedin className="w-3 h-3 text-gray-400" />
                        <a href={`https://${personalInfo.linkedinUrl}`} target="_blank" rel="noopener noreferrer" className="hover:underline inline-flex items-center gap-0.5">
                          {personalInfo.linkedinUrl.replace(/^(https?:\/\/)?(www\.)?/, '')}
                          <ExternalLink className="w-2 h-2 text-gray-400 print:hidden" />
                        </a>
                      </span>
                    )}
                    {personalInfo.githubUrl && (
                      <span className="flex items-center gap-1">
                        <Github className="w-3 h-3 text-gray-400" />
                        <a href={`https://${personalInfo.githubUrl}`} target="_blank" rel="noopener noreferrer" className="hover:underline inline-flex items-center gap-0.5">
                          {personalInfo.githubUrl.replace(/^(https?:\/\/)?(www\.)?/, '')}
                          <ExternalLink className="w-2 h-2 text-gray-400 print:hidden" />
                        </a>
                      </span>
                    )}
                    {personalInfo.portfolioUrl && (
                      <span className="flex items-center gap-1">
                        <Globe className="w-3 h-3 text-gray-400" />
                        <a href={`https://${personalInfo.portfolioUrl}`} target="_blank" rel="noopener noreferrer" className="hover:underline inline-flex items-center gap-0.5">
                          {personalInfo.portfolioUrl.replace(/^(https?:\/\/)?(www\.)?/, '')}
                          <ExternalLink className="w-2 h-2 text-gray-400 print:hidden" />
                        </a>
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Professional Summary */}
              {summary && (
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-1">
                    Professional Summary
                  </h3>
                  <p className="text-xs text-gray-650 leading-relaxed text-justify">
                    {summary}
                  </p>
                </div>
              )}

              {/* Work Experience */}
              {experience && experience.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-1">
                    Experience & Internships
                  </h3>
                  <div className="space-y-4">
                    {experience.map(exp => (
                      <div key={exp.id} className="space-y-1">
                        <div className="flex justify-between items-baseline">
                          <h4 className="text-xs font-bold text-gray-900">
                            {exp.role || "Role Title"} <span className="text-gray-400 font-normal">at</span> {exp.company || "Company"}
                          </h4>
                          <span className="text-xs font-medium text-gray-500">{exp.duration}</span>
                        </div>
                        {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                          <ul className="list-disc pl-4 space-y-0.5 text-xs text-gray-650">
                            {exp.bulletPoints.map((bullet, bIdx) => (
                              bullet.trim() && (
                                <li key={bIdx} className="text-justify">{bullet}</li>
                              )
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Technical Projects */}
              {projects && projects.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-1">
                    Technical Projects
                  </h3>
                  <div className="space-y-4">
                    {projects.map(proj => (
                      <div key={proj.id} className="space-y-1">
                        <div className="flex justify-between items-baseline">
                          <h4 className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                            {proj.title || "Project Title"}
                            {proj.links && (
                              <span className="text-[10px] text-gray-400 font-mono font-normal">
                                ({proj.links})
                              </span>
                            )}
                          </h4>
                          {proj.techStack && (
                            <span className="text-[10px] font-medium text-gray-500 italic bg-gray-50 px-2 py-0.5 rounded-sm border border-gray-100">
                              {proj.techStack}
                            </span>
                          )}
                        </div>
                        {proj.bulletPoints && proj.bulletPoints.length > 0 && (
                          <ul className="list-disc pl-4 space-y-0.5 text-xs text-gray-650">
                            {proj.bulletPoints.map((bullet, bIdx) => (
                              bullet.trim() && (
                                <li key={bIdx} className="text-justify">{bullet}</li>
                              )
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education */}
              {education && education.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-1">
                    Education
                  </h3>
                  <div className="space-y-3">
                    {education.map(edu => (
                      <div key={edu.id} className="flex justify-between items-baseline">
                        <div>
                          <h4 className="text-xs font-bold text-gray-900">{edu.degree || "Degree"}</h4>
                          <p className="text-[11px] text-gray-500 font-medium">{edu.institution || "Institution"}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-semibold text-gray-850 block">{edu.graduationYear}</span>
                          {edu.gpa && <span className="text-[10px] font-medium text-gray-400">GPA: {edu.gpa}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills */}
              {skills && skills.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest border-b border-gray-100 pb-1">
                    Skills & Technical Expertise
                  </h3>
                  <div className="space-y-1.5 text-xs">
                    {skills.map(cat => (
                      cat.category && cat.items.length > 0 && (
                        <div key={cat.id} className="grid grid-cols-4 gap-1 leading-normal">
                          <span className="font-bold text-gray-800 col-span-1">{cat.category}:</span>
                          <span className="text-gray-650 col-span-3">{cat.items.join(', ')}</span>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* TEMPLATE B: MODERN TECH LAYOUT                           */}
          {/* ========================================================= */}
          {template === 'modern' && (
            <div className="space-y-6">
              {/* Modern Header Banner */}
              <div className="pb-5 border-b-2" style={{ borderColor: themeColor }}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                  <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">
                      {personalInfo.fullName || "Your Full Name"}
                    </h1>
                    {personalInfo.professionalTitle && (
                      <p className="text-sm font-semibold tracking-wide mt-1" style={{ color: themeColor }}>
                        {personalInfo.professionalTitle}
                      </p>
                    )}
                  </div>
                  
                  {/* Dense Contact Details Badge Grid */}
                  {hasContactInfo && (
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-100">
                      {personalInfo.email && (
                        <span className="flex items-center gap-1.5 min-w-0">
                          <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          <a href={`mailto:${personalInfo.email}`} className="hover:underline truncate">{personalInfo.email}</a>
                        </span>
                      )}
                      {personalInfo.phone && (
                        <span className="flex items-center gap-1.5 shrink-0">
                          <Phone className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          <span>{personalInfo.phone}</span>
                        </span>
                      )}
                      {personalInfo.location && (
                        <span className="flex items-center gap-1.5 shrink-0">
                          <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          <span>{personalInfo.location}</span>
                        </span>
                      )}
                      {personalInfo.linkedinUrl && (
                        <span className="flex items-center gap-1.5 min-w-0">
                          <Linkedin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          <a href={`https://${personalInfo.linkedinUrl}`} target="_blank" rel="noopener noreferrer" className="hover:underline truncate inline-flex items-center gap-0.5">
                            {personalInfo.linkedinUrl.replace(/^(https?:\/\/)?(www\.)?/, '')}
                          </a>
                        </span>
                      )}
                      {personalInfo.githubUrl && (
                        <span className="flex items-center gap-1.5 min-w-0 col-span-2">
                          <Github className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                          <a href={`https://${personalInfo.githubUrl}`} target="_blank" rel="noopener noreferrer" className="hover:underline truncate inline-flex items-center gap-0.5">
                            {personalInfo.githubUrl.replace(/^(https?:\/\/)?(www\.)?/, '')}
                          </a>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Split Body Workspace: 2 Column Layout */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* COLUMN 1 & 2: PRIMARY CONTENT (Left side, 66% width) */}
                <div className="md:col-span-2 space-y-6">
                  {/* Summary */}
                  {summary && (
                    <div className="space-y-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: themeColor }}>
                        <span className="w-1.5 h-3.5 rounded-xs" style={{ backgroundColor: themeColor }} />
                        Executive Profile
                      </h3>
                      <p className="text-xs text-gray-600 text-justify leading-relaxed">
                        {summary}
                      </p>
                    </div>
                  )}

                  {/* Experience */}
                  {experience && experience.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: themeColor }}>
                        <span className="w-1.5 h-3.5 rounded-xs" style={{ backgroundColor: themeColor }} />
                        Professional History
                      </h3>
                      <div className="space-y-5">
                        {experience.map(exp => (
                          <div key={exp.id} className="relative pl-3 border-l-2 border-gray-100">
                            <div className="absolute -left-[6px] top-[4px] w-2.5 h-2.5 rounded-full border border-white" style={{ backgroundColor: themeColor }} />
                            <div className="flex justify-between items-baseline mb-1">
                              <h4 className="text-xs font-bold text-gray-900">
                                {exp.role || "Job Title"}
                              </h4>
                              <span className="text-[10px] font-bold text-gray-500 bg-gray-50 px-2 py-0.5 rounded-md border border-gray-100">
                                {exp.duration}
                              </span>
                            </div>
                            <p className="text-[11px] font-semibold text-gray-500 mb-1.5">{exp.company || "Company Name"}</p>
                            
                            {exp.bulletPoints && exp.bulletPoints.length > 0 && (
                              <ul className="space-y-1 text-xs text-gray-600 pl-3 list-disc">
                                {exp.bulletPoints.map((bullet, idx) => (
                                  bullet.trim() && (
                                    <li key={idx} className="text-justify">{bullet}</li>
                                  )
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Technical Projects */}
                  {projects && projects.length > 0 && (
                    <div className="space-y-4">
                      <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: themeColor }}>
                        <span className="w-1.5 h-3.5 rounded-xs" style={{ backgroundColor: themeColor }} />
                        Featured Projects
                      </h3>
                      <div className="space-y-5">
                        {projects.map(proj => (
                          <div key={proj.id} className="relative pl-3 border-l-2 border-gray-100">
                            <div className="absolute -left-[6px] top-[4px] w-2.5 h-2.5 rounded-full border border-white" style={{ backgroundColor: themeColor }} />
                            <div className="flex justify-between items-baseline mb-1">
                              <h4 className="text-xs font-bold text-gray-900">
                                {proj.title || "Project Title"}
                              </h4>
                              {proj.techStack && (
                                <span className="text-[10px] font-bold" style={{ color: themeColor }}>
                                  {proj.techStack}
                                </span>
                              )}
                            </div>
                            {proj.links && (
                              <p className="text-[10px] font-medium text-gray-400 mb-1.5 font-mono">{proj.links}</p>
                            )}
                            {proj.bulletPoints && proj.bulletPoints.length > 0 && (
                              <ul className="space-y-1 text-xs text-gray-600 pl-3 list-disc">
                                {proj.bulletPoints.map((bullet, idx) => (
                                  bullet.trim() && (
                                    <li key={idx} className="text-justify">{bullet}</li>
                                  )
                                ))}
                              </ul>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* COLUMN 3: SIDEBAR DETAILS (Right side, 33% width) */}
                <div className="md:col-span-1 space-y-6 md:pl-2">
                  {/* Skills Grid */}
                  {skills && skills.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: themeColor }}>
                        <span className="w-1.5 h-3.5 rounded-xs" style={{ backgroundColor: themeColor }} />
                        Core Expertise
                      </h3>
                      <div className="space-y-3.5">
                        {skills.map(cat => (
                          cat.category && cat.items.length > 0 && (
                            <div key={cat.id} className="space-y-1.5">
                              <h4 className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">{cat.category}</h4>
                              <div className="flex flex-wrap gap-1">
                                {cat.items.map((item, idx) => (
                                  <span 
                                    key={idx} 
                                    className="text-[10px] font-medium px-2 py-0.5 rounded-md"
                                    style={{ 
                                      backgroundColor: `${themeColor}12`, // 7% opacity
                                      color: themeColor,
                                      border: `1px solid ${themeColor}25` // 14% opacity border
                                    }}
                                  >
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Education */}
                  {education && education.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: themeColor }}>
                        <span className="w-1.5 h-3.5 rounded-xs" style={{ backgroundColor: themeColor }} />
                        Education
                      </h3>
                      <div className="space-y-4">
                        {education.map(edu => (
                          <div key={edu.id} className="space-y-1">
                            <h4 className="text-xs font-bold text-gray-900 leading-snug">{edu.degree || "Degree"}</h4>
                            <p className="text-[11px] text-gray-500 font-medium leading-none">{edu.institution || "Institution"}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-[10px] font-bold text-gray-400">{edu.graduationYear}</span>
                              {edu.gpa && (
                                <>
                                  <span className="text-gray-300 text-[10px]">•</span>
                                  <span className="text-[10px] font-bold text-gray-400">GPA {edu.gpa}</span>
                                </>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Portfolio Link / Additional Metadata */}
                  {personalInfo.portfolioUrl && (
                    <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 text-center text-xs">
                      <span className="text-gray-400 font-medium block mb-1">Interactive Portfolio</span>
                      <a 
                        href={`https://${personalInfo.portfolioUrl}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="font-bold underline inline-flex items-center gap-1"
                        style={{ color: themeColor }}
                      >
                        {personalInfo.portfolioUrl}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
