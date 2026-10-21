import React from 'react';
import { X, Printer, Download, Mail, Phone, MapPin, Linkedin, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO, EXPERIENCES, CV_PROJECTS } from '../data/portfolioData';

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
                  Thamer Almaqhawi — Co-Founder & CTO @ Fernas · KFUPM
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/Thamer_s_Resume.pdf"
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
            <div className="space-y-6 font-sans text-[#1A1A1A]">
              {/* Header / Contact Info */}
              <div className="border-b border-[#1A1A1A]/20 pb-4">
                <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#1A1A1A] mb-2 tracking-tight">
                  Thamer Almaqhawi
                </h1>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm text-[#1A1A1A]/85">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gray-500" />
                    {PERSONAL_INFO.location}
                  </span>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-1 hover:underline">
                    <Mail className="w-3.5 h-3.5 text-gray-500" />
                    {PERSONAL_INFO.email}
                  </a>
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-gray-500" />
                    {PERSONAL_INFO.phone}
                  </span>
                  <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">
                    <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
                    linkedin.com/in/thamer-almaqhawi
                  </a>
                </div>
              </div>

              {/* EDUCATION */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-3 pb-1 border-b border-[#1A1A1A]/20">
                  EDUCATION
                </h2>
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 text-sm">
                    <div>
                      <span className="font-bold text-[#1A1A1A]">King Fahd University of Petroleum & Minerals (KFUPM)</span>
                      <span className="text-[#1A1A1A]/80"> — B.S. in Computer Science</span>
                    </div>
                    <span className="text-xs font-semibold text-[#1A1A1A] sm:text-right shrink-0">
                      EXPECTED JUN 2030
                    </span>
                  </div>

                  <div className="text-sm space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                      <div>
                        <span className="font-bold text-[#1A1A1A]">Saud Al-Faisal Secondary School</span>
                        <span className="text-[#1A1A1A]/80"> — High School Diploma · 98.86%</span>
                      </div>
                      <span className="text-xs font-semibold text-[#1A1A1A] sm:text-right shrink-0">
                        JUN 2026
                      </span>
                    </div>
                    <p className="text-xs text-[#1A1A1A]/80">
                      SAT: 1510/1600 (800/800 Math) · IELTS Academic: 7.5/9.0
                    </p>
                  </div>
                </div>
              </div>

              {/* EXPERIENCE */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-3 pb-1 border-b border-[#1A1A1A]/20">
                  EXPERIENCE
                </h2>
                <div className="space-y-4">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id} className="text-sm space-y-1">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                        <span className="font-bold text-[#1A1A1A]">
                          {exp.role}
                        </span>
                        <span className="text-xs font-semibold text-[#1A1A1A] sm:text-right shrink-0">
                          {exp.date}
                        </span>
                      </div>

                      {exp.organization && (
                        <p className="text-xs text-[#1A1A1A]/70 italic">
                          {exp.organization}
                        </p>
                      )}

                      <ul className="space-y-1 pt-0.5">
                        {exp.highlights && exp.highlights.length > 0 ? (
                          exp.highlights.map((h, i) => (
                            <li key={i} className="text-xs text-[#1A1A1A]/90 flex items-start gap-2 leading-relaxed">
                              <span className="text-[#1A1A1A] select-none shrink-0">•</span>
                              <span>{h}</span>
                            </li>
                          ))
                        ) : (
                          <li className="text-xs text-[#1A1A1A]/90 flex items-start gap-2 leading-relaxed">
                            <span className="text-[#1A1A1A] select-none shrink-0">•</span>
                            <span>{exp.description}</span>
                          </li>
                        )}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* PROJECTS */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-3 pb-1 border-b border-[#1A1A1A]/20">
                  PROJECTS
                </h2>
                <div className="space-y-3">
                  {CV_PROJECTS.map((proj, idx) => (
                    <div key={idx} className="text-sm space-y-1">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                        <span className="font-bold text-[#1A1A1A]">
                          {proj.title}
                        </span>
                        <span className="text-xs font-semibold text-[#1A1A1A] sm:text-right shrink-0">
                          {proj.tagline}
                        </span>
                      </div>
                      <p className="text-xs text-[#1A1A1A]/85 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* SKILLS */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-3 pb-1 border-b border-[#1A1A1A]/20">
                  SKILLS
                </h2>
                <p className="text-xs text-[#1A1A1A]/90 leading-relaxed">
                  <span className="font-bold">Languages:</span> {PERSONAL_INFO.skills.languages.join(', ')} &nbsp;·&nbsp;
                  <span className="font-bold">Technologies:</span> {PERSONAL_INFO.skills.technologies.join(', ')} &nbsp;·&nbsp;
                  <span className="font-bold">Areas:</span> {PERSONAL_INFO.skills.areas.join(', ')}
                </p>
              </div>

              {/* CERTIFICATIONS */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] mb-3 pb-1 border-b border-[#1A1A1A]/20">
                  CERTIFICATIONS
                </h2>
                <div className="space-y-1.5 text-xs text-[#1A1A1A]/90 leading-relaxed">
                  <p>
                    <span className="font-bold">Harvard University:</span> CS50x · CS50AI
                  </p>
                  <p>
                    <span className="font-bold">IBM SkillsBuild (2026):</span> Data Fundamentals · AI Fundamentals · Cybersecurity Fundamentals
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
                  href="/Thamer_s_Resume.pdf"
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
                  href="/Thamer_s_Resume.pdf"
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

