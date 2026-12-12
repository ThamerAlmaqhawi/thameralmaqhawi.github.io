import React from 'react';
import { X, Printer, Download, Mail, Phone, Linkedin, Github, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  PERSONAL_INFO,
  RESEARCH_EXPERIENCES,
  WORK_EXPERIENCES,
  ENTREPRENEURSHIP_EXPERIENCES,
  CV_PROJECTS
} from '../data/portfolioData';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ isOpen, onClose }) => {
  const handlePrint = () => {
    try {
      window.focus();
      window.print();
    } catch (err) {
      console.error('Print error:', err);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-xs">
          <motion.div
            id="printable-cv"
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="bg-white border-2 border-[#1A1A1A] rounded-2xl max-w-4xl w-full p-6 sm:p-10 shadow-[6px_6px_0px_#1A1A1A] sm:shadow-[8px_8px_0px_#1A1A1A] relative max-h-[92vh] overflow-y-auto text-[#1A1A1A]"
          >
            {/* Top Bar Action Controls */}
            <div className="flex items-center justify-between border-b border-[#1A1A1A]/20 pb-4 mb-6 no-print">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider bg-[#FFD84D] px-2.5 py-1 rounded border border-[#1A1A1A]">
                  CURRICULUM VITAE
                </span>
                <span className="text-xs font-mono text-gray-500 hidden sm:inline">
                  Thamer Almaqhawi — Co-Founder & CTO @ Fernas · CEO @ Darajah
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.resumePdf}
                  download="Thamer_Almaqhawi_Resume.pdf"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1A1A1A] bg-[#FFD84D] hover:bg-[#FFE37A] transition-colors text-xs font-bold font-heading cursor-pointer text-[#1A1A1A]"
                  title="Download Original PDF"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden xs:inline">Download PDF</span>
                </a>

                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#1A1A1A] bg-[#ECECE8] hover:bg-[#FFD84D] transition-colors text-xs font-bold font-heading cursor-pointer"
                  title="Print / Save PDF"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span className="hidden xs:inline">Print</span>
                </button>

                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full border border-[#1A1A1A] bg-[#ECECE8] hover:bg-[#FFD84D] text-[#1A1A1A] transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Printable CV Container matching exact PDF */}
            <div className="space-y-5 font-sans text-[#1A1A1A]">
              {/* Header / Contact Info */}
              <div className="text-center border-b border-[#1A1A1A]/20 pb-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#1A1A1A] mb-2 tracking-tight">
                  Thamer Almaqhawi
                </h1>
                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#1A1A1A]/85">
                  <span className="inline-flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-gray-500" />
                    {PERSONAL_INFO.phone}
                  </span>
                  <span className="text-gray-300 hidden sm:inline">|</span>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="inline-flex items-center gap-1 hover:underline">
                    <Mail className="w-3.5 h-3.5 text-gray-500" />
                    {PERSONAL_INFO.email}
                  </a>
                  <span className="text-gray-300 hidden sm:inline">|</span>
                  <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                    <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                    linkedin.com/in/thamer-almaqhawi
                  </a>
                  <span className="text-gray-300 hidden sm:inline">|</span>
                  <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:underline">
                    <Github className="w-3.5 h-3.5 text-[#1A1A1A]" />
                    github.com/ThamerAlmaqhawi
                  </a>
                </div>
              </div>

              {/* EDUCATION */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-2.5 pb-1 border-b border-[#1A1A1A]/40">
                  EDUCATION
                </h2>
                <div className="space-y-2.5">
                  {PERSONAL_INFO.education.map((edu, idx) => (
                    <div key={idx} className="text-xs sm:text-sm space-y-0.5">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <span className="font-bold text-[#1A1A1A]">{edu.institution}</span>
                        <span className="text-xs text-[#1A1A1A]/85 sm:text-right shrink-0">
                          {edu.location}
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <span className="text-xs text-[#1A1A1A]/90 italic">
                          {edu.degree}
                          {edu.scores ? ` | ${edu.scores.join(' | ')}` : ''}
                        </span>
                        <span className="text-xs text-[#1A1A1A]/85 italic sm:text-right shrink-0">
                          {edu.period}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* RESEARCH EXPERIENCE */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-2.5 pb-1 border-b border-[#1A1A1A]/40">
                  RESEARCH EXPERIENCE
                </h2>
                <div className="space-y-3.5">
                  {RESEARCH_EXPERIENCES.map((res) => (
                    <div key={res.id} className="text-sm space-y-1">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <span className="font-bold text-[#1A1A1A]">{res.role}</span>
                        <span className="text-xs text-[#1A1A1A] sm:text-right shrink-0">{res.date}</span>
                      </div>
                      {(res.subtitle || res.location) && (
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <span className="text-xs text-[#1A1A1A]/80 italic">{res.subtitle || res.organization}</span>
                          {res.location && (
                            <span className="text-xs text-[#1A1A1A]/80 italic sm:text-right shrink-0">{res.location}</span>
                          )}
                        </div>
                      )}
                      {res.highlights && (
                        <ul className="space-y-1 pt-0.5">
                          {res.highlights.map((h, i) => (
                            <li key={i} className="text-xs text-[#1A1A1A]/90 flex items-start gap-2 leading-relaxed">
                              <span className="text-[#1A1A1A] select-none shrink-0">•</span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* EXPERIENCE */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-2.5 pb-1 border-b border-[#1A1A1A]/40">
                  EXPERIENCE
                </h2>
                <div className="space-y-3.5">
                  {WORK_EXPERIENCES.map((exp) => (
                    <div key={exp.id} className="text-sm space-y-1">
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <span className="font-bold text-[#1A1A1A]">{exp.role}</span>
                        <span className="text-xs text-[#1A1A1A] sm:text-right shrink-0">{exp.date}</span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <span className="text-xs text-[#1A1A1A]/80 italic">{exp.organization}</span>
                        {exp.location && (
                          <span className="text-xs text-[#1A1A1A]/80 italic sm:text-right shrink-0">{exp.location}</span>
                        )}
                      </div>
                      {exp.highlights && (
                        <ul className="space-y-1 pt-0.5">
                          {exp.highlights.map((h, i) => (
                            <li key={i} className="text-xs text-[#1A1A1A]/90 flex items-start gap-2 leading-relaxed">
                              <span className="text-[#1A1A1A] select-none shrink-0">•</span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* ENTREPRENEURSHIP AND LEADERSHIP */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-2.5 pb-1 border-b border-[#1A1A1A]/40">
                  ENTREPRENEURSHIP AND LEADERSHIP
                </h2>
                <div className="space-y-3">
                  {ENTREPRENEURSHIP_EXPERIENCES.map((ent) => {
                    const isCompact = ent.id === 'ent-water' || ent.id === 'ent-games';
                    if (isCompact) {
                      return (
                        <div key={ent.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs">
                          <span>
                            <span className="font-bold text-[#1A1A1A]">{ent.role}:</span>{' '}
                            <span className="text-[#1A1A1A]/90">{ent.highlights?.[0] || ent.description}</span>
                          </span>
                          <span className="text-xs text-[#1A1A1A] sm:text-right shrink-0">{ent.date}</span>
                        </div>
                      );
                    }
                    return (
                      <div key={ent.id} className="text-sm space-y-1">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <span className="font-bold text-[#1A1A1A]">{ent.role}</span>
                          <span className="text-xs text-[#1A1A1A] sm:text-right shrink-0">{ent.date}</span>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <span className="text-xs text-[#1A1A1A]/80 italic">
                            {ent.subtitle || ent.organization}
                          </span>
                          {ent.location && (
                            <span className="text-xs text-[#1A1A1A]/80 italic sm:text-right shrink-0">{ent.location}</span>
                          )}
                        </div>
                        {ent.highlights && (
                          <ul className="space-y-1 pt-0.5">
                            {ent.highlights.map((h, i) => (
                              <li key={i} className="text-xs text-[#1A1A1A]/90 flex items-start gap-2 leading-relaxed">
                                <span className="text-[#1A1A1A] select-none shrink-0">•</span>
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* PROJECTS */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-2.5 pb-1 border-b border-[#1A1A1A]/40">
                  PROJECTS
                </h2>
                <div className="space-y-1.5">
                  {CV_PROJECTS.map((proj, idx) => (
                    <p key={idx} className="text-xs text-[#1A1A1A]/90 leading-relaxed">
                      <span className="font-bold text-[#1A1A1A]">{proj.title}</span>
                      {' | '}
                      <span className="italic">{proj.context}:</span>{' '}
                      {proj.description}
                    </p>
                  ))}
                </div>
              </div>

              {/* HONORS AND CERTIFICATIONS */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-2.5 pb-1 border-b border-[#1A1A1A]/40">
                  HONORS AND CERTIFICATIONS
                </h2>
                <div className="space-y-1 text-xs text-[#1A1A1A]/90 leading-relaxed">
                  <p>
                    <span className="font-bold text-[#1A1A1A]">9th Place Nationally, Resilience in Action CTF</span>,{' '}
                    <span className="italic">Aramco × Immersive</span>, against company employees
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <p>
                      <span className="font-bold text-[#1A1A1A]">Data, AI, and Cybersecurity Fundamentals</span>,{' '}
                      <span className="italic">IBM SkillsBuild</span>
                    </p>
                    <span className="text-xs text-[#1A1A1A] sm:text-right shrink-0">2026</span>
                  </div>
                </div>
              </div>

              {/* TECHNICAL SKILLS */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-2.5 pb-1 border-b border-[#1A1A1A]/40">
                  TECHNICAL SKILLS
                </h2>
                <div className="space-y-1 text-xs text-[#1A1A1A]/90 leading-relaxed">
                  <p>
                    <span className="font-bold">Programming:</span> {PERSONAL_INFO.skills.languages.join(', ')}
                    {' · '}
                    <span className="font-bold">Tools:</span> {PERSONAL_INFO.skills.technologies.join(', ')}
                  </p>
                  <p>
                    <span className="font-bold">Areas:</span> {PERSONAL_INFO.skills.areas.join(', ')}
                    {' · '}
                    <span className="font-bold">Languages:</span> {PERSONAL_INFO.skills.spokenLanguages.join(', ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer controls */}
            <div className="mt-8 pt-4 border-t border-[#1A1A1A]/20 flex flex-wrap items-center justify-between gap-3 no-print">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-gray-500">
                  Official CV — Thamer Almaqhawi
                </span>
                <span className="text-xs text-gray-300 hidden sm:inline">|</span>
                <a
                  href={PERSONAL_INFO.resumePdf}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-mono text-[#3B82F6] hover:underline hidden sm:inline-flex items-center gap-1"
                >
                  <FileText className="w-3.5 h-3.5" />
                  View Raw PDF
                </a>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.resumePdf}
                  download="Thamer_Almaqhawi_Resume.pdf"
                  className="px-4 py-2 rounded-xl bg-[#FFD84D] hover:bg-[#FFE37A] text-[#1A1A1A] font-extrabold font-heading text-sm transition-colors cursor-pointer inline-flex items-center gap-1.5 border border-[#1A1A1A]"
                >
                  <Download className="w-4 h-4" />
                  Download Resume (.PDF)
                </a>
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-xl bg-[#1A1A1A] text-white hover:bg-[#3B82F6] font-extrabold font-heading text-sm transition-colors cursor-pointer"
                >
                  Close CV
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
