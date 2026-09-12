import React, { useState } from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';
import { certificates } from '../data/certificates';
import Modal from './Modal';

export default function Certifications() {
  const [previewCert, setPreviewCert] = useState(null);

  return (
    <section id="certifications" className="py-24 md:py-32 border-t border-white/[0.08] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left mb-14">
          <div className="text-xs font-mono text-[#A1A1AA] tracking-widest uppercase mb-2">
            05 / CERTIFICATIONS
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F5F5] tracking-tight">
            Accreditations &amp; credentials.
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA] max-w-2xl">
            Cryptographically verified industry credentials establishing foundational knowledge in defense and analytics.
          </p>
        </div>

        {/* Horizontal Certificate Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="surface-card flex flex-col justify-between overflow-hidden group"
            >
              {/* Thumbnail Container */}
              <div
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0B] border-b border-white/[0.08] cursor-pointer"
                onClick={() => setPreviewCert(cert)}
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = '/images/certificates/cert-placeholder.svg';
                  }}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111113]/90 text-xs font-mono text-white border border-white/[0.2]">
                    <Eye className="w-3.5 h-3.5" /> Preview
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-xs font-mono text-[#71717A]">
                    {cert.issuer} • {cert.date}
                  </div>
                  <h3 className="text-lg font-bold text-[#F5F5F5] mt-1 group-hover:text-[#4F7CFF] transition-colors leading-snug">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#A1A1AA] leading-relaxed line-clamp-2">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                  <button
                    onClick={() => setPreviewCert(cert)}
                    className="text-xs font-mono text-[#A1A1AA] hover:text-white"
                  >
                    PREVIEW
                  </button>

                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#4F7CFF] hover:underline"
                    >
                      <span>VERIFY</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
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
