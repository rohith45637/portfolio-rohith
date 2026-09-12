import React, { useState } from 'react';
import { 
  Award, 
  ExternalLink, 
  CheckCircle2, 
  Calendar, 
  KeyRound, 
  Eye, 
  ShieldCheck 
} from 'lucide-react';
import { certificates } from '../data/certificates';
import Modal from './Modal';

export default function Certifications() {
  const [previewCert, setPreviewCert] = useState(null);

  return (
    <section id="certifications" className="py-24 relative border-t border-slate-800/80 bg-[#070A10]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#00F0FF]/10 border border-[#00F0FF]/20 text-[#00F0FF] text-xs font-mono font-medium mb-3">
            <span>05</span>
            <span>//</span>
            <span>ACCREDITATION &amp; VALIDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Certifications
          </h2>
          <p className="mt-2 text-base text-slate-400 max-w-2xl">
            Verified security accreditations validating baseline knowledge, defensive operations, and threat hunting principles.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="cyber-card flex flex-col justify-between overflow-hidden group hover:border-[#00F0FF]/50 transition-all"
            >
              {/* Certificate Image Banner */}
              <div 
                className="relative h-44 bg-[#0A0F1D] border-b border-slate-800 overflow-hidden cursor-pointer group"
                onClick={() => setPreviewCert(cert)}
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = '/images/certificates/cert-placeholder.svg';
                  }}
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#070A10]/90 border border-[#00F0FF] text-[#00F0FF] text-xs font-mono">
                    <Eye className="w-3.5 h-3.5" /> Preview Certificate
                  </span>
                </div>
                <div className="absolute top-2.5 right-2.5">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 backdrop-blur-md flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> VERIFIED
                  </span>
                </div>
              </div>

              {/* Certificate Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#00F0FF] transition-colors leading-snug">
                    {cert.title}
                  </h3>
                  
                  <div className="mt-1 text-xs font-mono text-[#38BDF8] flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" />
                    <span>{cert.issuer}</span>
                  </div>

                  <p className="mt-2 text-xs text-slate-300 leading-relaxed">
                    {cert.description}
                  </p>

                  <div className="mt-3 space-y-1 text-[11px] font-mono text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      <span>Issued: {cert.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <KeyRound className="w-3 h-3 text-slate-500" />
                      <span>ID: {cert.credentialId}</span>
                    </div>
                  </div>

                  {/* Skills Tagged */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {cert.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800/80 text-slate-300 border border-slate-700/60"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions Footer */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <button
                    onClick={() => setPreviewCert(cert)}
                    className="text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#00F0FF]" /> Preview
                  </button>

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-[#0E1626] border border-[#00F0FF]/40 text-[#00F0FF] hover:bg-[#00F0FF] hover:text-[#070A10] transition-all"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verify</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Certificate Modal Preview */}
      {previewCert && (
        <Modal
          isOpen={Boolean(previewCert)}
          onClose={() => setPreviewCert(null)}
          title={`CREDENTIAL RECORD: ${previewCert.title}`}
        >
          <div className="space-y-4 text-left">
            <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-950">
              <img
                src={previewCert.image}
                alt={previewCert.title}
                className="w-full h-auto object-contain"
              />
            </div>
            
            <div className="p-3.5 rounded-lg bg-[#070A10] border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">ISSUING ENTITY:</span>
                <span className="text-white font-bold">{previewCert.issuer}</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">ISSUE DATE:</span>
                <span className="text-slate-200">{previewCert.date}</span>
              </div>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">CREDENTIAL ID:</span>
                <span className="text-[#00F0FF] font-mono">{previewCert.credentialId}</span>
              </div>
            </div>

            {previewCert.verificationUrl && (
              <div className="pt-2">
                <a
                  href={previewCert.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#00F0FF] text-[#070A10] font-bold font-mono text-xs flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" /> Open Official Verification Portal
                </a>
              </div>
            )}
          </div>
        </Modal>
      )}
    </section>
  );
}
