import React, { useState } from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';
import { certificates } from '../data/certificates';
import Modal from './Modal';
import SectionWatermark from './SectionWatermark';

export default function Certifications() {
  const [previewCert, setPreviewCert] = useState(null);

  return (
    <section id="certifications" className="py-24 md:py-32 border-t border-white/[0.08] relative overflow-hidden">
      {/* Huge Section Background Title with Clipped Light Sweep */}
      <SectionWatermark text="CERTIFICATIONS" theme="violet-magenta" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
            <span>06 / CERTIFICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F5F5] tracking-tight">
            Accreditations &amp; credentials.
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA] max-w-2xl">
            Cryptographically verified industry credentials validating core algorithmic engineering, data structures, and automation competencies.
          </p>
        </div>

        {/* Featured Certificate Card */}
        <div className="max-w-4xl mx-auto text-left">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl bg-[#0E1017]/90 border border-white/[0.12] hover:border-[#4F7CFF]/40 transition-all duration-300 backdrop-blur-xl overflow-hidden shadow-2xl group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Thumbnail / Certificate Preview (5 cols) */}
                <div
                  className="lg:col-span-5 relative bg-[#07070A] border-b lg:border-b-0 lg:border-r border-white/[0.08] cursor-pointer min-h-[220px] flex items-center justify-center overflow-hidden"
                  onClick={() => setPreviewCert(cert)}
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-contain p-2 group-hover:scale-[1.03] transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = '/images/certificates/cert-placeholder.svg';
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0E1017]/90 text-xs font-mono text-white border border-white/[0.2] shadow-lg">
                      <Eye className="w-3.5 h-3.5 text-[#22D3EE]" /> Expand Certificate
                    </span>
                  </div>
                </div>

                {/* Body Details (7 cols) */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                      <span className="text-xs font-mono text-[#22D3EE] font-bold">
                        {cert.issuer}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono text-[#2DD4A8] bg-[#2DD4A8]/10 border border-[#2DD4A8]/20">
                        OFFICIALLY VERIFIED
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#F5F5F5] mt-3 group-hover:text-[#4F7CFF] transition-colors leading-snug">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      {cert.description}
                    </p>

                    {/* Key Competency Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-4">
                      {cert.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/[0.04] text-[#F5F5F5] border border-white/[0.06]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Bar: Verification ID & Actions */}
                  <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs font-mono text-[#71717A]">
                      ID: <span className="text-[#4F7CFF] font-semibold">{cert.credentialId}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setPreviewCert(cert)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono text-[#A1A1AA] hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>PREVIEW</span>
                      </button>

                      {cert.verificationUrl && (
                        <a
                          href={cert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-mono font-medium text-white bg-[#4F7CFF] hover:bg-[#3D68EC] transition shadow-md shadow-[#4F7CFF]/20"
                        >
                          <span>VERIFY ONLINE</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Certificate Modal */}
      {previewCert && (
        <Modal
          isOpen={Boolean(previewCert)}
          onClose={() => setPreviewCert(null)}
          title={`CREDENTIAL // ${previewCert.title}`}
        >
          <div className="space-y-4 text-left">
            <div className="rounded-xl overflow-hidden border border-white/[0.08] bg-[#0A0A0B]">
              <img
                src={previewCert.image}
                alt={previewCert.title}
                className="w-full h-auto object-contain"
              />
            </div>
            
            <div className="p-4 rounded-xl bg-[#17171A] border border-white/[0.06] space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-[#71717A]">ISSUING ENTITY:</span>
                <span className="text-white font-semibold">{previewCert.issuer}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#71717A]">ISSUE DATE:</span>
                <span className="text-white">{previewCert.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#71717A]">CREDENTIAL ID:</span>
                <span className="text-[#4F7CFF]">{previewCert.credentialId}</span>
              </div>
            </div>

            {previewCert.verificationUrl && (
              <a
                href={previewCert.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-[#4F7CFF] text-white font-mono text-xs font-medium flex items-center justify-center gap-2 hover:bg-[#3D68EC] transition"
              >
                <span>Open Verification Portal</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </Modal>
      )}
    </section>
  );
}
