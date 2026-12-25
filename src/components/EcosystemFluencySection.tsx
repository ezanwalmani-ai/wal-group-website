import React from 'react';

interface EcosystemLogo {
  name: string;
  src: string;
  width: number;
  height: number;
  heightClass: string;
}

// Genuine official SVG / transparent WebP brand logos in original proportions and colors.
// Platforms without a verifiable standalone official logo asset (Amazon Cortex, SAP Ariba, SAP S/4HANA) are intentionally omitted.
const ECOSYSTEM_LOGOS: EcosystemLogo[] = [
  // Fleet & Logistics
  { name: 'Amazon Relay', src: '/images/ecosystem/amazon-relay.svg', width: 220, height: 50, heightClass: 'h-6 sm:h-7 md:h-8' },
  { name: 'Netradyne', src: '/images/ecosystem/netradyne.svg', width: 220, height: 37, heightClass: 'h-5 sm:h-6 md:h-[26px]' },
  // Procurement & ERP
  { name: 'SAP', src: '/images/ecosystem/sap.svg', width: 105, height: 52, heightClass: 'h-7 sm:h-8 md:h-9' },
  { name: 'Coupa', src: '/images/ecosystem/coupa.svg', width: 173, height: 52, heightClass: 'h-6 sm:h-7 md:h-8' },
  { name: 'Oracle', src: '/images/ecosystem/oracle.svg', width: 220, height: 29, heightClass: 'h-4 sm:h-[18px] md:h-5' },
  // Accounting & Payroll
  { name: 'QuickBooks', src: '/images/ecosystem/quickbooks.svg', width: 203, height: 52, heightClass: 'h-7 sm:h-8 md:h-9' },
  { name: 'ADP', src: '/images/ecosystem/adp.svg', width: 114, height: 52, heightClass: 'h-6 sm:h-7 md:h-8' },
  { name: 'Xero', src: '/images/ecosystem/xero.svg', width: 52, height: 52, heightClass: 'h-8 sm:h-9 md:h-10' },
  // HR & Recruitment
  { name: 'SmartRecruiters', src: '/images/ecosystem/smartrecruiters.svg', width: 220, height: 43, heightClass: 'h-6 sm:h-7 md:h-[30px]' },
  { name: 'Fountain', src: '/images/ecosystem/fountain.svg', width: 220, height: 38, heightClass: 'h-5 sm:h-6 md:h-[26px]' },
  { name: 'Workday', src: '/images/ecosystem/workday.svg', width: 105, height: 52, heightClass: 'h-8 sm:h-9 md:h-10' },
  { name: 'BambooHR', src: '/images/ecosystem/bamboohr.svg', width: 220, height: 31, heightClass: 'h-5 sm:h-[22px] md:h-6' },
  // Digital & E-Commerce
  { name: 'WordPress', src: '/images/ecosystem/wordpress.webp', width: 470, height: 96, heightClass: 'h-6 sm:h-7 md:h-8' },
  { name: 'Shopify', src: '/images/ecosystem/shopify.svg', width: 166, height: 52, heightClass: 'h-7 sm:h-8 md:h-9' },
  { name: 'Google Ads', src: '/images/ecosystem/google-ads.svg', width: 42, height: 52, heightClass: 'h-9 sm:h-10 md:h-11' },
  { name: 'Meta', src: '/images/ecosystem/meta.svg', width: 220, height: 44, heightClass: 'h-5 sm:h-6 md:h-[26px]' },
];

export const EcosystemFluencySection: React.FC = () => {
  return (
    <section
      aria-label="Proven Ecosystem Fluency"
      className="ecosystem-fluency-section py-12 sm:py-16 bg-[#000000] border-b border-white/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-10 text-center">
        <h2 className="text-sm sm:text-base font-extrabold tracking-[0.2em] uppercase text-[#ff7700]">
          PROVEN ECOSYSTEM FLUENCY.
        </h2>
      </div>

      {/* Seamless infinite right-to-left logo marquee (pauses smoothly on hover) */}
      <div className="ecosystem-marquee-viewport ecosystem-marquee-mask w-full overflow-hidden">
        <div className="flex w-max items-center animate-ecosystem-marquee-left">
          {/* Sequence A */}
          <div className="flex items-center shrink-0">
            {ECOSYSTEM_LOGOS.map((logo) => (
              <div
                key={`a-${logo.name}`}
                className="shrink-0 px-6 sm:px-9 md:px-11 flex items-center justify-center"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  width={logo.width}
                  height={logo.height}
                  loading="eager"
                  decoding="async"
                  className={`${logo.heightClass} w-auto max-w-none object-contain select-none opacity-95 hover:opacity-100 transition-opacity`}
                />
              </div>
            ))}
          </div>

          {/* Sequence B (exact duplicate for gapless infinite scrolling) */}
          <div className="flex items-center shrink-0" aria-hidden="true">
            {ECOSYSTEM_LOGOS.map((logo) => (
              <div
                key={`b-${logo.name}`}
                className="shrink-0 px-6 sm:px-9 md:px-11 flex items-center justify-center"
              >
                <img
                  src={logo.src}
                  alt=""
                  width={logo.width}
                  height={logo.height}
                  loading="eager"
                  decoding="async"
                  className={`${logo.heightClass} w-auto max-w-none object-contain select-none opacity-95 hover:opacity-100 transition-opacity`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
