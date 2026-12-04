import { useState } from 'react';
import { Check, Copy, Download, FileText, Github, Mail, Phone } from 'lucide-react';
import { PROFILE, RESUME_PDF_URL } from '../data/portfolio';
import { ScrollReveal3D } from './ScrollReveal3D';

interface ContactSectionProps {
  onExportHtml: () => void;
  exportConfirmed: boolean;
}

export function ContactSection({ onExportHtml, exportConfirmed }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      const textArea = document.createElement('textarea');
      textArea.value = PROFILE.email;
      textArea.style.position = 'fixed';
      textArea.style.opacity = '0';
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <>
      <section id="contact" className="relative py-16 sm:py-24 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ScrollReveal3D>
            <div className="rounded-3xl border border-blue-500/30 bg-gradient-to-br from-[#0d2047]/85 via-[#07132a]/92 to-[#040915]/95 p-7 sm:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-medium tracking-wide text-blue-300">
                    Contact &amp; Standalone Export
                  </p>
                  <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                    Let&rsquo;s build fast, scalable web applications.
                  </h2>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300 max-w-xl">
                    Available for senior frontend engineering roles and architectural collaborations across fintech, EdTech, and modern React &amp; Next.js ecosystems. You can also download this entire portfolio as a single standalone HTML file ready to host anywhere.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="inline-flex items-center gap-2 hover:text-white transition-colors"
                    >
                      <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <span>{PROFILE.email}</span>
                    </a>
                    <a
                      href={PROFILE.phoneHref}
                      className="inline-flex items-center gap-2 font-mono text-xs sm:text-sm hover:text-white transition-colors tabular-nums"
                    >
                      <Phone className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <span>{PROFILE.phone}</span>
                    </a>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 hover:text-white transition-colors"
                    >
                      <Github className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <span>{PROFILE.githubLabel}</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={onExportHtml}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 active:scale-[0.99] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {exportConfirmed
                        ? 'Portfolio HTML Downloaded'
                        : 'Download Standalone Portfolio (.html)'}
                    </span>
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-[#050d1e]/85 px-4 py-2.5 text-sm font-medium text-slate-100 hover:border-blue-400/60 hover:bg-blue-950/50 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-sky-400" aria-hidden="true" />
                          <span>Email Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-blue-400" aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>

                    <a
                      href={RESUME_PDF_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-[#050d1e]/85 px-4 py-2.5 text-sm font-medium text-slate-100 hover:border-blue-400/60 hover:bg-blue-950/50 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                    >
                      <FileText className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <span>View Resume PDF</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal3D>
        </div>
      </section>

      <footer className="relative z-10 border-t border-slate-800/80 py-8">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex items-center gap-5">
            <a href="/portfolio.html" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              Standalone HTML
            </a>
            <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              GitHub
            </a>
            <a href={`mailto:${PROFILE.email}`} className="hover:text-white transition-colors">
              Email
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
