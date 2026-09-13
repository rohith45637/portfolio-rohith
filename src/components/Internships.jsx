import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Calendar, ArrowUpRight, ShieldCheck, Award, Eye, Download } from 'lucide-react';
import { internships } from '../data/internships';
import Modal from './Modal';

export default function Internships() {
  const [previewCert, setPreviewCert] = useState(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="internships" 
      ref={sectionRef}
      className="py-24 md:py-32 border-t border-white/[0.08] relative bg-[#07070A] overflow-hidden"
    >
      {/* Background Ambient Aurora Lights */}
      <div className="absolute top-1/3 -left-36 w-80 h-80 bg-[#4F7CFF]/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-36 w-80 h-80 bg-[#8B5CF6]/5 rounded-full blur-[130px] pointer-events-none" />

      {/* Watermark Depth Layer */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden opacity-[0.02]">
        <span className="text-[18vw] font-black font-mono tracking-tighter text-white whitespace-nowrap">
          INTERNSHIPS
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-left mb-16 md:mb-20">
          <div className="flex items-center gap-2 text-xs font-mono text-[#22D3EE] tracking-widest uppercase mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
            <span>03 / INTERNSHIPS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#F5F5F5] tracking-tight">
            Practical Training &amp; Cybersecurity Experience
          </h2>
          <p className="mt-3 text-base text-[#A1A1AA] max-w-2xl">
            Verified industry internships and specialized systems training establishing operational capabilities in cybersecurity defense.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Timeline Connector Line (Desktop Center, Mobile Left) */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-8 w-[2px] -translate-x-1/2 bg-white/[0.08] pointer-events-none">
            {/* Animated Progress Gradient Line */}
            <div 
              className={`w-full h-full bg-gradient-to-b from-[#22D3EE] via-[#4F7CFF] to-[#8B5CF6] transition-transform duration-1000 ease-out origin-top ${
                isVisible ? 'scale-y-100' : 'scale-y-0'
              }`}
            />
          </div>

          <div className="space-y-14 md:space-y-20">
            {internships.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const isNux = item.accent === 'cyan';

              return (
                <div 
                  key={item.id}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? 'md:flex-row-reverse' : ''
                  } gap-8 md:gap-14`}
                >
                  {/* Timeline Center Node with glowing pulse */}
                  <div className="absolute left-4 md:left-1/2 top-7 -translate-x-1/2 z-20 flex items-center justify-center">
                    <div className={`w-6 h-6 rounded-full bg-[#07070A] border-2 ${
                      isNux ? 'border-[#22D3EE]' : 'border-[#8B5CF6]'
                    } flex items-center justify-center shadow-lg transition-transform duration-500 hover:scale-125`}>
                      <span className={`w-2 h-2 rounded-full ${
                        isNux ? 'bg-[#22D3EE]' : 'bg-[#8B5CF6]'
                      } animate-pulse`} />
                    </div>
                  </div>

                  {/* Spacer for 2-column alternating layout on desktop */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card Content Column (Reveals from Left for NUX, from Right for Phoenix) */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 transition-all duration-700 ease-out ${
                    isVisible 
                      ? 'opacity-100 translate-x-0' 
                      : isEven 
                        ? 'opacity-0 md:-translate-x-10 translate-y-6' 
                        : 'opacity-0 md:translate-x-10 translate-y-6'
                  }`}>
                    <div className={`relative rounded-2xl bg-[#0E1017]/90 border ${
                      isNux 
                        ? 'border-white/[0.1] hover:border-[#22D3EE]/50 hover:shadow-[0_10px_35px_rgba(34,211,238,0.12)]' 
                        : 'border-white/[0.1] hover:border-[#8B5CF6]/50 hover:shadow-[0_10px_35px_rgba(139,92,246,0.12)]'
                    } p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 group text-left overflow-hidden`}>
                      
                      {/* Top Accent Gradient Bar */}
                      <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${
                        isNux 
                          ? 'from-[#4F7CFF] via-[#22D3EE] to-transparent' 
                          : 'from-[#8B5CF6] via-[#4F7CFF] to-transparent'
                      }`} />

                      {/* Header: Company & Number Indicator */}
                      <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.06]">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded ${
                            isNux 
                              ? 'bg-[#22D3EE]/10 text-[#22D3EE] border border-[#22D3EE]/25' 
                              : 'bg-[#8B5CF6]/10 text-[#8B5CF6] border border-[#8B5CF6]/25'
                          }`}>
                            INTERNSHIP // {item.number}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs font-mono text-[#2DD4A8] bg-[#2DD4A8]/10 border border-[#2DD4A8]/20 px-2.5 py-0.5 rounded-full">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>CONFIRMED</span>
                        </div>
                      </div>

                      {/* Company Name & Role */}
                      <div className="mt-4 space-y-2">
                        <h3 className={`text-xl sm:text-2xl font-extrabold text-[#F5F5F5] tracking-tight group-hover:transition-colors ${
                          isNux ? 'group-hover:text-[#22D3EE]' : 'group-hover:text-[#8B5CF6]'
                        }`}>
                          {item.company}
                        </h3>
                        <div className={`text-sm sm:text-base font-semibold ${
                          isNux ? 'text-[#22D3EE]' : 'text-[#A78BFA]'
                        }`}>
                          {item.role}
                        </div>
                      </div>

                      {/* Location & Duration Metadata Strip */}
                      <div className="flex flex-wrap items-center gap-y-2 gap-x-4 pt-3 text-xs font-mono text-[#A1A1AA]">
                        <span className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#71717A]" />
                          <span>{item.location}</span>
                        </span>
                        <span className="text-white/20">•</span>
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#71717A]" />
                          <span>{item.duration}</span>
                        </span>
                      </div>

                      {/* Description Blockquote */}
                      <div className="mt-4 p-3.5 rounded-xl bg-[#07070A]/70 border border-white/[0.04]">
                        <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed italic">
                          "{item.description}"
                        </p>
                      </div>

                      {/* Certificate-Supported Details */}
                      <div className="mt-5 space-y-2">
                        <div className="text-[10px] font-mono text-[#71717A] uppercase tracking-wider flex items-center gap-1.5">
                          <Award className="w-3 h-3 text-[#22D3EE]" />
                          <span>VERIFIED CREDENTIAL DETAILS</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {item.certificateDetails.map((detail, dIdx) => (
                            <span 
                              key={dIdx}
                              className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-white/[0.03] border border-white/[0.06] text-[#E4E4E7]"
                            >
                              {detail}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Button: VIEW CERTIFICATE (Only when real certificate is available) */}
                      {item.certificateImage && (
                        <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                          <span className="text-[11px] font-mono text-[#71717A]">
                            OFFICIAL CERTIFICATE ON FILE
                          </span>
                          
                          <button
                            onClick={() => setPreviewCert(item)}
                            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer shadow-lg ${
                              isNux
                                ? 'bg-[#22D3EE] text-[#07070A] hover:bg-[#06B6D4] shadow-[#22D3EE]/20'
                                : 'bg-[#8B5CF6] text-white hover:bg-[#7C3AED] shadow-[#8B5CF6]/20'
                            }`}
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>VIEW CERTIFICATE</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Bottom Timeline Arrow Indicator */}
          <div className="relative mt-8 flex justify-center">
            <div className="w-8 h-8 rounded-full bg-[#11131A] border border-white/[0.12] flex items-center justify-center text-[#22D3EE] text-xs font-mono shadow-md">
              ▼
            </div>
          </div>

        </div>

      </div>

      {/* Certificate Lightbox Modal */}
      {previewCert && (
        <Modal
          isOpen={Boolean(previewCert)}
          onClose={() => setPreviewCert(null)}
          title={`INTERNSHIP CERTIFICATE // ${previewCert.company}`}
        >
          <div className="space-y-4 text-left">
            <div className="rounded-xl overflow-hidden border border-white/[0.08] bg-[#0A0A0B]">
              <img
                src={previewCert.certificateImage}
                alt={`${previewCert.company} Certificate`}
                className="w-full h-auto object-contain"
              />
            </div>

            <div className="p-4 rounded-xl bg-[#17171A] border border-white/[0.06] space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-[#71717A]">ORGANIZATION:</span>
                <span className="text-white font-semibold">{previewCert.company}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#71717A]">PROGRAM:</span>
                <span className="text-white">{previewCert.role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#71717A]">TIMEFRAME:</span>
                <span className="text-[#22D3EE]">{previewCert.duration}</span>
              </div>
            </div>

            {previewCert.certificatePdf && (
              <div className="pt-2 flex items-center gap-3">
                <a
                  href={previewCert.certificatePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#22D3EE] text-[#07070A] font-mono text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#06B6D4] transition"
                >
                  <Eye className="w-4 h-4" />
                  <span>Open Full PDF</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href={previewCert.certificatePdf}
                  download="nux-internship-certificate.pdf"
                  className="py-2.5 px-4 rounded-xl bg-white/[0.06] text-white font-mono text-xs font-semibold flex items-center justify-center gap-2 hover:bg-white/[0.12] transition"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </a>
              </div>
            )}
          </div>
        </Modal>
      )}
    </section>
  );
}