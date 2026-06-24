'use client';

const CLIENTS = [
  { name: 'Gulshan Dynasty', color: 'hover:text-[#D4AF37] hover:border-[#D4AF37]/40' },
  { name: 'Godrej Properties', color: 'hover:text-[#00A651] hover:border-[#00A651]/40' },
  { name: 'Mahagun Portico', color: 'hover:text-[#FF2D55] hover:border-[#FF2D55]/40' },
  { name: 'Devika Group', color: 'hover:text-[#007AFF] hover:border-[#007AFF]/40' },
  { name: 'Dunab', color: 'hover:text-[#FF9500] hover:border-[#FF9500]/40' },
  { name: 'Sanfran Group', color: 'hover:text-[#5856D6] hover:border-[#5856D6]/40' }
];

export default function ClientMarquee() {
  // Duplicate list to create seamless infinite scroll loop
  const marqueeItems = [...CLIENTS, ...CLIENTS, ...CLIENTS, ...CLIENTS];

  return (
    <div className="w-full overflow-hidden py-10 relative">
      {/* Side gradients to fade out edges */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0A0A0F] to-transparent z-10 light:from-[#F8F8FC]" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0A0A0F] to-transparent z-10 light:from-[#F8F8FC]" />

      {/* Scrolling Track */}
      <div className="flex w-max animate-marquee gap-8">
        {marqueeItems.map((client, idx) => (
          <div
            key={idx}
            className={`flex h-16 items-center justify-center rounded-2xl border border-white/5 bg-white/2 px-8 font-display text-sm font-bold uppercase tracking-widest text-[#9999BB]/40 transition-all duration-300 ${client.color} hover:bg-white/5 hover:scale-105 light:border-black/5 light:bg-black/2 light:text-[#555577]/40`}
          >
            {client.name}
          </div>
        ))}
      </div>
    </div>
  );
}
