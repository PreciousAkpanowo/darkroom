import { ArrowRightIcon } from "./icons";
import { DarkroomPlate } from "./darkroom-plate";

export function Hero() {
  return (
    <div className="flex min-h-[520px] items-center gap-12 px-16 py-[72px]">
      <div className="flex flex-1 flex-col gap-[22px]">
        <div className="flex h-fit items-center gap-2.5">
          <div className="size-1.5 rounded-full bg-[#c1541f]" />
          <div className="font-['Inter'] text-[11px] font-medium uppercase leading-normal tracking-[2.64px] text-[#8a8f99]">
            Generative film emulation
          </div>
        </div>

        <div className="flex h-fit w-full flex-col font-['Fraunces'] text-[68px] leading-[1.02] tracking-[-1.6px] text-[#eceef2]">
          <div>Develop light into</div>
          <div>something you can feel.</div>
        </div>

        <div className="h-fit w-[500px] font-['Inter'] text-base leading-[1.6] tracking-[0.2px] text-[#8a8f99]">
          Darkroom turns seeds into rich, grainy prints. Dial grain, drift and
          bloom in real time, then save the emulsion that feels right — no
          chemicals required.
        </div>

        <div className="mt-2 mb-0 mx-0 flex h-fit items-center gap-4">
          <a
            href="#studio"
            className="flex shrink-0 items-center gap-[9px] rounded-full bg-[#c1541f] px-[26px] py-3.5 shadow-[0px_6px_22px_-4px_rgba(193,84,31,0.6),0px_0px_0px_1px_rgba(193,84,31,0.4)] transition-transform hover:brightness-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7efe7] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <div className="font-['Inter'] text-sm font-semibold leading-normal tracking-[0.3px] text-[#f7efe7]">
              Start developing
            </div>
            <ArrowRightIcon className="size-4 text-[#f7efe7]" />
          </a>
          <a
            href="#showcase"
            className="flex shrink-0 items-center gap-[9px] rounded-full border-[1.5px] border-[#2a2e35] px-[26px] py-3.5 transition-colors hover:border-[#8a8f99] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#eceef2] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <div className="font-['Inter'] text-sm font-medium leading-normal tracking-[0.3px] text-[#eceef2]">
              See the gallery
            </div>
          </a>
        </div>
      </div>

      <div
        id="studio"
        className="flex h-fit w-[420px] shrink-0 scroll-mt-12 flex-col items-center justify-center"
      >
        <DarkroomPlate theme="cool" />
      </div>
    </div>
  );
}
