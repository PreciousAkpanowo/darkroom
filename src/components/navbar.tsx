const navLinks = [
  { label: "Presets", href: "#studio" },
  { label: "Gallery", href: "#showcase" },
  { label: "Pricing", href: "#" },
  { label: "Docs", href: "#" },
];

export function Navbar() {
  return (
    <div className="flex h-[76px] shrink-0 items-center gap-6 border-b border-b-[#23262c] px-16 py-0">
      <div className="flex shrink-0 items-center gap-[9px]">
        <div className="size-[22px] rounded-full bg-[#c1541f] shadow-[0px_0px_14px_-2px_rgba(193,84,31,0.6)]" />
        <div className="font-['Inter'] text-[13px] font-semibold uppercase leading-normal tracking-[3px] text-[#eceef2]">
          Darkroom
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center gap-[38px]">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={link.href === "#" ? (event) => event.preventDefault() : undefined}
            className="font-['Inter'] text-[13px] leading-normal tracking-[0.4px] text-[#8a8f99] transition-colors hover:text-[#eceef2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c1541f] focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-sm"
          >
            {link.label}
          </a>
        ))}
      </div>

      <a
        href="#studio"
        className="flex shrink-0 items-end justify-end gap-2 rounded-full bg-[#c1541f] px-5 py-2.5 shadow-[0px_6px_22px_-4px_rgba(193,84,31,0.6)] transition-shadow hover:shadow-[0px_6px_26px_-2px_rgba(193,84,31,0.75)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7efe7] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        <div className="font-['Inter'] text-[13px] font-semibold leading-normal tracking-[0.3px] text-[#f7efe7]">
          Open studio
        </div>
      </a>
    </div>
  );
}
