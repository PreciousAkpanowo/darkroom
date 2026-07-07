import { DarkroomPlate } from "./darkroom-plate";

export function VariantShowcase() {
  return (
    <div
      id="showcase"
      className="flex min-h-[560px] scroll-mt-12 flex-col items-center gap-9 border-t border-t-[#23262c] px-16 py-20"
    >
      <div className="flex h-fit max-w-[640px] flex-col items-center gap-3.5">
        <div className="font-['Inter'] text-[11px] font-medium uppercase leading-normal tracking-[2.64px] text-[#8a8f99]">
          Two moods, one plate
        </div>
        <div className="text-center font-['Fraunces'] text-[44px] leading-[1.05] tracking-[-0.9px] text-[#eceef2]">
          Warm workbench, or cool room
        </div>
        <div className="text-center font-['Inter'] text-[15px] leading-[1.6] text-[#8a8f99]">
          The same developing plate ships in two skins. Switch the whole
          studio between a sepia darkroom bench and a cool low-light room.
        </div>
      </div>

      <div className="flex h-fit flex-wrap items-start justify-center gap-12">
        <div className="flex h-fit shrink-0 flex-col items-center gap-4">
          <DarkroomPlate theme="warm" />
          <div className="font-['Inter'] text-xs uppercase leading-normal tracking-[1.4px] text-[#8a8f99]">
            Workbench · warm
          </div>
        </div>
        <div className="flex h-fit shrink-0 flex-col items-center gap-4">
          <DarkroomPlate theme="cool" />
          <div className="font-['Inter'] text-xs uppercase leading-normal tracking-[1.4px] text-[#8a8f99]">
            Dark room · cool
          </div>
        </div>
      </div>
    </div>
  );
}
