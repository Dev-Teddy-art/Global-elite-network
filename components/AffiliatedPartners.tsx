import Image from 'next/image';

const partners = [
  {
    name: 'Vopnu City',
    tagline: 'Smart Urban Developments & Prime Commercial Estates',
    badge: 'Verified Developer',
    properties: '15+ Verified Locations',
    description:
      'Pioneering sustainable, technology-driven smart estate communities with rapid capital appreciation and registered titles.',
    image: '/partners/vopnu-city.jpg',
  },
  {
    name: 'Reftop Homes',
    tagline: 'Luxury Living & High-Yield Residential Properties',
    badge: 'Strategic Developer',
    properties: '25+ Prime Developments',
    description:
      'Delivering premium residential masterpieces across prime corridors with exceptional construction standards and flexible payment schemes.',
    image: '/partners/reftop-homes.jpg',
  },
  {
    name: 'Trustworth Homes & Properties',
    tagline: 'Affordable Luxury, Land Banking & High ROI Estates',
    badge: 'Institutional Partner',
    properties: '40+ Prime Allocations',
    description:
      'Specialists in property development, asset procurement, and strategic land banking opportunities with guaranteed instant physical allocation.',
    image: '/partners/trustworth-homes.jpg',
  },
];

export default function AffiliatedPartners() {
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider bg-[#FF6B4A]/10 text-[#FF6B4A] border border-[#FF6B4A]/20 px-4 py-1.5 rounded-full">
            Institutional Trust & Backing
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Our Strategic Real Estate Partners
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Global Sales Elite partners directly with Nigeria’s most reputable property developers. Every deal you close is backed by verified legal titles, physical allocations, and secure commission disbursements.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="group bg-white dark:bg-[#121620]/90 border border-slate-200 dark:border-slate-800/90 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:border-[#FF6B4A]/40 transition-all duration-300 flex flex-col"
            >
              {/* Photo Banner */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-900">
                <Image
                  src={partner.image}
                  alt={`${partner.name} executive team meeting`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-white/90 dark:bg-black/75 backdrop-blur-md text-slate-900 dark:text-white px-3 py-1 rounded-full border border-white/20">
                    {partner.badge}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[11px] font-mono font-bold text-amber-400">
                    {partner.properties}
                  </span>
                  <h3 className="text-xl font-black text-white">{partner.name}</h3>
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#FF6B4A]">
                    {partner.tagline}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {partner.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 font-medium">Direct Commission</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                    Up to 15% Verified
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}