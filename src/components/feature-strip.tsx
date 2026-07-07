const features = [
  {
    index: "01 · Grain",
    title: "Real emulsion texture",
    body: "Sweep from fine ISO 100 to coarse ISO 3200 and watch structure bloom across the print in real time.",
  },
  {
    index: "02 · Drift",
    title: "Colour that flows",
    body: "Push hues from calm to turbulent. Drift shifts the whole palette like light bleeding through the enlarger.",
  },
  {
    index: "03 · Bloom",
    title: "Warm or cool at will",
    body: "Bias the highlights amber-rose or cool blue. Every seed keeps its own signature glow when you save it.",
  },
];

export function FeatureStrip() {
  return (
    <div className="flex h-fit gap-6 border-t border-t-[#23262c] px-16 py-14">
      {features.map((feature) => (
        <div
          key={feature.title}
          className="flex h-fit flex-1 flex-col gap-3 rounded-[20px] border border-[#23262c] bg-[#101216] p-7"
        >
          <div className="font-['Inter'] text-[11px] font-medium uppercase leading-normal tracking-[1.98px] text-[#c1541f]">
            {feature.index}
          </div>
          <div className="font-['Fraunces'] text-2xl leading-[1.1] tracking-[-0.4px] text-[#eceef2]">
            {feature.title}
          </div>
          <div className="font-['Inter'] text-[13px] leading-[1.6] text-[#8a8f99]">
            {feature.body}
          </div>
        </div>
      ))}
    </div>
  );
}
