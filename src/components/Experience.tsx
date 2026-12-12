import React from 'react';
import { Briefcase, FlaskConical, Rocket, CheckCircle2, Trophy } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const getCategoryMeta = (category?: 'research' | 'work' | 'entrepreneurship') => {
    switch (category) {
      case 'research':
        return {
          label: 'RESEARCH',
          icon: <FlaskConical className="w-3 h-3 sm:w-4.5 sm:h-4.5 text-purple-600 shrink-0" />,
          iconBg: 'bg-purple-50 border-purple-200',
          badgeStyle: 'text-purple-700 bg-purple-50 border-purple-200',
          borderAccent: 'border-purple-300',
          checkColor: 'text-purple-600'
        };
      case 'entrepreneurship':
        return {
          label: 'VENTURE & LEADERSHIP',
          icon: <Rocket className="w-3 h-3 sm:w-4.5 sm:h-4.5 text-amber-600 shrink-0" />,
          iconBg: 'bg-amber-50 border-amber-200',
          badgeStyle: 'text-amber-800 bg-amber-50 border-amber-200',
          borderAccent: 'border-amber-300',
          checkColor: 'text-amber-600'
        };
      default:
        return {
          label: 'EXPERIENCE',
          icon: <Briefcase className="w-3 h-3 sm:w-4.5 sm:h-4.5 text-[#3B82F6] shrink-0" />,
          iconBg: 'bg-[#3B82F6]/10 border-[#3B82F6]/20',
          badgeStyle: 'text-[#3B82F6] bg-[#3B82F6]/10 border-[#3B82F6]/20',
          borderAccent: 'border-[#3B82F6]/30',
          checkColor: 'text-[#3B82F6]'
        };
    }
  };

  return (
    <section id="experience" className="w-full max-w-6xl mx-auto px-3 sm:px-6 md:px-8 py-6 sm:py-12 border-t border-[#1A1A1A]/10">
      {/* Section Header */}
      <div className="mb-4 sm:mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#1A1A1A] mb-1 sm:mb-2">
            03 — RESEARCH, VENTURES &amp; EXPERIENCE
          </p>
          <h2 className="text-xl sm:text-4xl md:text-5xl font-black font-heading uppercase text-[#1A1A1A] tracking-tight">
            Learning in public.
          </h2>
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FFD84D] border border-[#1A1A1A] shadow-[2px_2px_0px_#1A1A1A] text-[10px] sm:text-xs font-mono font-bold self-start sm:self-auto">
          <Trophy className="w-3.5 h-3.5 text-[#1A1A1A] shrink-0" />
          <span>9th Nationally · Aramco × Immersive CTF</span>
        </div>
      </div>

      {/* Experience List - 2 Columns on all devices like desktop */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-5 md:gap-6">
        {EXPERIENCES.map((exp) => {
          const meta = getCategoryMeta(exp.category);
          return (
            <div
              key={exp.id}
              className="framer-card p-3 sm:p-6 md:p-7 shadow-[3px_3px_0px_#1A1A1A] sm:shadow-[4px_4px_0px_#1A1A1A] bg-white flex flex-col justify-between hover:border-[#3B82F6] sm:hover:-translate-y-0.5 transition-all min-h-[160px] sm:min-h-[240px]"
            >
              <div>
                {/* Header with Icon & Date Badge */}
                <div className="flex items-center justify-between gap-1.5 mb-1.5 sm:mb-2.5">
                  <div className="flex items-center gap-1.5">
                    <div className={`w-6 h-6 sm:w-9 sm:h-9 rounded-lg border flex items-center justify-center shrink-0 ${meta.iconBg}`}>
                      {meta.icon}
                    </div>
                    <span className={`hidden sm:inline-block font-mono text-[9px] font-bold px-1.5 py-0.5 rounded border uppercase ${meta.badgeStyle}`}>
                      {meta.label}
                    </span>
                  </div>

                  {/* Date Badge */}
                  <span className="font-mono text-[8px] sm:text-xs font-bold text-[#3B82F6] bg-[#3B82F6]/10 px-1.5 sm:px-2.5 py-0.5 rounded border border-[#3B82F6]/20 uppercase whitespace-nowrap shrink-0">
                    {exp.date}
                  </span>
                </div>

                {/* Role / Title */}
                <h3 className="text-xs sm:text-xl md:text-2xl font-bold font-heading text-[#1A1A1A] leading-tight mb-0.5 sm:mb-1">
                  {exp.role}
                </h3>

                {exp.subtitle && (
                  <p className="text-[9px] sm:text-xs font-sans font-semibold text-[#1A1A1A]/80 mb-0.5">
                    {exp.subtitle}
                  </p>
                )}

                {exp.organization && (
                  <p className="text-[9px] sm:text-xs font-mono text-[#1A1A1A]/60 mb-1.5 sm:mb-2">
                    {exp.organization}
                  </p>
                )}

                <p className="text-[10px] sm:text-sm text-[#1A1A1A]/80 leading-relaxed font-sans mb-2 sm:mb-3">
                  {exp.description}
                </p>

                {exp.highlights && exp.highlights.length > 0 && (
                  <ul className={`space-y-1 sm:space-y-1.5 pl-1 sm:pl-2 border-l-2 ${meta.borderAccent}`}>
                    {exp.highlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="text-[9px] sm:text-xs text-[#1A1A1A]/70 flex items-start gap-1 sm:gap-1.5 leading-snug">
                        <CheckCircle2 className={`w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 shrink-0 mt-0.5 ${meta.checkColor}`} />
                        <span className="line-clamp-2 sm:line-clamp-none">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {exp.id === 'ent-fernas' && (
                  <div className="mt-3 pt-2.5 border-t border-[#1A1A1A]/10 space-y-2">
                    <div>
                      <span className="text-[8px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-[#3B82F6] block mb-1">
                        Studio Products (6):
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {['Haq', 'MenaBonka', 'KFUPM Masar', 'LinkU', 'Scalendars', 'Prototype'].map((p) => (
                          <span key={p} className="text-[8px] sm:text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-50 text-blue-900 border border-blue-200">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-[8px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-purple-600 block mb-1">
                        FernasLabs Research (2):
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {['Post-Quantum Computing', 'Exploratory Prototype'].map((r) => (
                          <span key={r} className="text-[8px] sm:text-[10px] font-mono px-1.5 py-0.5 rounded bg-purple-50 text-purple-900 border border-purple-200">
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
