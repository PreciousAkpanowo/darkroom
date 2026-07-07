const productLinks = [
  { label: "Presets", href: "#studio" },
  { label: "Gallery", href: "#showcase" },
  { label: "Pricing", href: "#" },
  { label: "Changelog", href: "#" },
];
const companyLinks = [
  { label: "Studio", href: "#" },
  { label: "About", href: "#" },
  { label: "Journal", href: "#" },
  { label: "Contact", href: "#" },
];

export function Footer() {
  return (
    <div className="flex h-fit shrink-0 justify-between gap-6 border-t border-t-[#23262c] bg-[#101216] px-16 py-12">
      <div className="flex w-[300px] shrink-0 flex-col gap-3">
        <div className="font-['Inter'] text-[13px] font-semibold uppercase leading-normal tracking-[3px] text-[#eceef2]">
          Darkroom
        </div>
        <div className="flex items-center gap-[9px]" />
        <div className="font-['Inter'] text-[13px] leading-[1.6] text-[#5b606b]">
          Develop light into something you can feel. Made for photographers
          who miss the smell of fixer.
        </div>
      </div>

      <div className="flex h-fit flex-1 justify-end gap-[72px]">
        <div className="flex flex-col gap-3">
          <div className="font-['Inter'] text-[11px] font-medium uppercase leading-normal tracking-[1.98px] text-[#8a8f99]">
            Product
          </div>
          {productLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={link.href === "#" ? (event) => event.preventDefault() : undefined}
              className="font-['Inter'] text-[13px] leading-normal text-[#8a8f99] transition-colors hover:text-[#eceef2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c1541f] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <div className="font-['Inter'] text-[11px] font-medium uppercase leading-normal tracking-[1.98px] text-[#8a8f99]">
            Company
          </div>
          {companyLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={link.href === "#" ? (event) => event.preventDefault() : undefined}
              className="font-['Inter'] text-[13px] leading-normal text-[#8a8f99] transition-colors hover:text-[#eceef2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c1541f] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
