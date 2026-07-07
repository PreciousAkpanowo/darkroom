import { useId, useState } from "react";
import { CheckIcon, DiceIcon, RewindIcon } from "./icons";
import { PrintRender } from "./print-render";

export type PlateTheme = "cool" | "warm";

const themes: Record<
  PlateTheme,
  {
    bg: string;
    muted: string;
    border: string;
    trayShadow: string;
    seedBg: string;
    seedBorder: string;
    seedText: string;
    glow: string;
    ink: string;
    track: string;
    caption: string;
    bottomBarBg: string;
    bottomBarBorder: string;
    divider: string;
  }
> = {
  cool: {
    bg: "bg-[radial-gradient(circle,_rgb(24,_27,_33)_0%,_rgb(18,_20,_25)_46%,_rgb(13,_15,_19)_74%,_rgb(9,_10,_13)_100%)]",
    muted: "text-[#8a8f99]",
    border: "border-[#2a2e35]",
    trayShadow:
      "shadow-[inset_0px_3px_16px_rgba(0,0,0,0.72),inset_0px_0px_0px_1px_rgba(255,255,255,0.08),0px_18px_44px_-14px_rgba(0,0,0,0.82)]",
    seedBg: "bg-[#0a0b0eb3]",
    seedBorder: "border-[#ffffff1f]",
    seedText: "text-[#e4e7ec]",
    glow: "shadow-[inset_0px_0px_60px_rgba(130,150,190,0.12),inset_0px_0px_18px_rgba(0,0,0,0.55)]",
    ink: "text-[#eceef2]",
    track: "bg-[#23262c]",
    caption: "text-[#5b606b]",
    bottomBarBg: "bg-[#101216]",
    bottomBarBorder: "border-t-[#23262c]",
    divider: "bg-[#23262c]",
  },
  warm: {
    bg: "bg-[radial-gradient(circle,_rgb(34,_27,_18)_0%,_rgb(26,_22,_16)_46%,_rgb(22,_19,_15)_74%,_rgb(17,_14,_10)_100%)]",
    muted: "text-[#a39b8f]",
    border: "border-[#3a322a]",
    trayShadow:
      "shadow-[inset_0px_3px_16px_rgba(0,0,0,0.65),inset_0px_0px_0px_1px_rgba(193,84,31,0.12),0px_18px_44px_-14px_rgba(0,0,0,0.75)]",
    seedBg: "bg-[#0e0c09b3]",
    seedBorder: "border-[#f2ede61a]",
    seedText: "text-[#e7e0d6]",
    glow: "shadow-[inset_0px_0px_64px_rgba(193,84,31,0.2),inset_0px_0px_18px_rgba(0,0,0,0.5)]",
    ink: "text-[#f2ede6]",
    track: "bg-[#2e2822]",
    caption: "text-[#6b6459]",
    bottomBarBg: "bg-[#1d1813]",
    bottomBarBorder: "border-t-[#2e2822]",
    divider: "bg-[#2e2822]",
  },
};

type ControlKey = "grain" | "drift" | "bloom";

const defaultValues: Record<ControlKey, number> = { grain: 42, drift: 60, bloom: 78 };

function driftWord(pct: number) {
  if (pct < 33) return "calm";
  if (pct > 66) return "turbulent";
  return "flowing";
}

function bloomWord(pct: number) {
  if (pct < 33) return "cool";
  if (pct > 66) return "warm";
  return "neutral";
}

const controlConfig: Record<
  ControlKey,
  { label: string; min: string; max: string; format: (pct: number) => string }
> = {
  grain: {
    label: "Grain",
    min: "fine",
    max: "coarse",
    format: (pct) => `${Math.round(pct)} · ISO ${Math.round(100 + (pct / 100) * 3100)}`,
  },
  drift: {
    label: "Drift",
    min: "calm",
    max: "turbulent",
    format: (pct) => `${(pct / 100).toFixed(1)} · ${driftWord(pct)}`,
  },
  bloom: {
    label: "Bloom",
    min: "cool",
    max: "warm",
    format: (pct) =>
      pct > 66 ? "warm · amber-rose" : pct < 33 ? "cool · blue" : "neutral",
  },
};

const presets = ["Portra", "Ektar", "Tri-X", "CineStill"];
const defaultSeed = "4B9E";
const defaultPreset = "Portra";

function randomSeed() {
  return Math.floor(Math.random() * 0xffff)
    .toString(16)
    .toUpperCase()
    .padStart(4, "0");
}

export function DarkroomPlate({ theme = "cool" }: { theme?: PlateTheme }) {
  const t = themes[theme];
  const idPrefix = useId();
  const [values, setValues] = useState(defaultValues);
  const [preset, setPreset] = useState(defaultPreset);
  const [seed, setSeed] = useState(defaultSeed);
  const [saved, setSaved] = useState(false);

  function handleReseed() {
    setSeed(randomSeed());
    setValues({
      grain: Math.round(Math.random() * 100),
      drift: Math.round(Math.random() * 100),
      bloom: Math.round(Math.random() * 100),
    });
  }

  function handleDevelop() {
    setValues(defaultValues);
    setPreset(defaultPreset);
    setSeed(defaultSeed);
  }

  function handleSave() {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1600);
  }

  return (
    <div
      className={`flex h-fit w-[390px] flex-col overflow-clip px-6 pt-5 pb-0 ${t.bg}`}
    >
      <div className="flex h-9 shrink-0 items-center justify-between">
        <div className={`font-['Inter'] text-[11px] font-medium uppercase leading-normal tracking-[2.64px] ${t.muted}`}>
          DARKROOM · PLATE 07
        </div>
        <button
          type="button"
          onClick={handleReseed}
          aria-label="Reseed"
          className={`flex size-8 shrink-0 items-center justify-center rounded-full border-[1.5px] text-[#a39b8f] transition-transform hover:border-[#c1541f] hover:text-[#c1541f] active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c1541f] ${t.border}`}
        >
          <DiceIcon className="size-4" />
        </button>
      </div>

      <div className={`relative mt-5 mb-0 mx-0 flex h-[358px] w-full shrink-0 flex-col overflow-clip rounded-[28px] ${t.trayShadow}`}>
        <div className="absolute inset-0 flex size-full flex-col">
          <PrintRender
            seed={seed}
            grain={values.grain}
            drift={values.drift}
            bloom={values.bloom}
          />
        </div>
        <div className={`absolute bottom-3.5 left-3.5 flex items-center rounded-full border px-3 py-[5px] backdrop-blur ${t.seedBg} ${t.seedBorder}`}>
          <div className={`font-['Inter'] text-[11px] leading-normal tracking-[0.88px] ${t.seedText}`}>
            {`seed · ${seed}`}
          </div>
        </div>
        <div className={`absolute inset-0 flex flex-col rounded-[28px] ${t.glow}`} />
      </div>

      <div className="mt-[22px] mb-0 mx-0 flex h-fit shrink-0 flex-col gap-[7px]">
        <div className={`font-['Fraunces'] text-[34px] leading-[1.04] tracking-[-0.68px] ${t.ink}`}>
          Umber Tide
        </div>
        <div className={`font-['Inter'] text-xs leading-normal tracking-[0.24px] ${t.muted}`}>
          {`grain ${Math.round(values.grain)} · drift ${(values.drift / 100).toFixed(1)} · bloom ${bloomWord(values.bloom)}`}
        </div>
      </div>

      <div className="mt-6 mb-0 mx-0 flex h-fit shrink-0 flex-col gap-[22px]">
        {(Object.keys(controlConfig) as ControlKey[]).map((key) => {
          const config = controlConfig[key];
          const pct = values[key];
          const inputId = `${idPrefix}-${key}`;

          return (
            <div key={key} className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <label
                  htmlFor={inputId}
                  className={`font-['Inter'] text-[11px] font-medium uppercase leading-normal tracking-[1.98px] ${t.muted}`}
                >
                  {config.label}
                </label>
                <div className={`font-['Inter'] text-xs leading-normal tracking-[0.48px] ${t.ink}`}>
                  {config.format(pct)}
                </div>
              </div>
              <div className="group relative flex h-4 w-full items-center">
                <div className={`relative h-1 w-full rounded-full ${t.track}`}>
                  <div
                    className="absolute left-0 top-0 h-full rounded-full bg-[#c1541f]"
                    style={{ width: `${pct}%` }}
                  />
                  <div
                    className="pointer-events-none absolute top-1/2 size-[18px] -translate-y-1/2 rounded-full bg-[#f2ede6] shadow-[0px_2px_6px_rgba(0,0,0,0.6),0px_0px_10px_rgba(193,84,31,0.35)] transition-shadow group-focus-within:ring-2 group-focus-within:ring-[#c1541f] group-focus-within:ring-offset-2 group-focus-within:ring-offset-black"
                    style={{ left: `calc(${pct}% - 9px)` }}
                  />
                </div>
                <input
                  id={inputId}
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={pct}
                  onChange={(event) =>
                    setValues((prev) => ({
                      ...prev,
                      [key]: Number(event.target.value),
                    }))
                  }
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  aria-label={`${config.label} control`}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className={`font-['Inter'] text-[10px] uppercase leading-normal tracking-[1.4px] ${t.caption}`}>
                  {config.min}
                </div>
                <div className={`font-['Inter'] text-[10px] uppercase leading-normal tracking-[1.4px] ${t.caption}`}>
                  {config.max}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-[22px] mb-0 mx-0 flex h-fit shrink-0 flex-wrap gap-[9px]">
        {presets.map((presetOption) => {
          const active = presetOption === preset;
          return (
            <button
              key={presetOption}
              type="button"
              onClick={() => setPreset(presetOption)}
              aria-pressed={active}
              className={
                active
                  ? "flex items-center rounded-full bg-[#c1541f] px-[15px] py-[7px] shadow-[0px_0px_14px_-2px_rgba(193,84,31,0.5)] transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c1541f] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  : `flex items-center rounded-full border px-[15px] py-[7px] transition-colors hover:border-[#c1541f] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c1541f] focus-visible:ring-offset-2 focus-visible:ring-offset-black ${t.border}`
              }
            >
              <div
                className={
                  active
                    ? "font-['Inter'] text-xs font-medium leading-normal tracking-[0.36px] text-[#16130f]"
                    : `font-['Inter'] text-xs leading-normal tracking-[0.36px] ${t.muted}`
                }
              >
                {presetOption}
              </div>
            </button>
          );
        })}
      </div>

      <div className={`mt-5 mb-0 mx-0 h-px w-full shrink-0 flex-col ${t.divider}`} />

      <div className={`mt-auto mb-0 flex h-fit shrink-0 items-center justify-between px-6 mx-[-24px] pt-[15px] pb-[18px] border-t ${t.bottomBarBg} ${t.bottomBarBorder}`}>
        <button
          type="button"
          onClick={handleDevelop}
          className="flex items-center gap-2 rounded-full border-[1.5px] border-[#c1541fb3] px-[17px] py-2.5 transition-transform hover:bg-[#c1541f1a] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c1541f] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          <RewindIcon className="size-3.5 text-[#c1541f]" />
          <div className="font-['Inter'] text-xs font-medium uppercase leading-normal tracking-[1.92px] text-[#c1541f]">
            Develop
          </div>
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={saved}
          className="flex items-center gap-2 rounded-full bg-[#c1541f] px-6 py-3 shadow-[0px_6px_22px_-4px_rgba(193,84,31,0.6),0px_0px_0px_1px_rgba(193,84,31,0.4)] transition-transform hover:brightness-110 active:scale-95 disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f7efe7] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
        >
          {saved && <CheckIcon className="size-3.5 text-[#f7efe7]" />}
          <div className="font-['Inter'] text-[13px] font-semibold leading-normal tracking-[0.26px] text-[#f7efe7]">
            {saved ? "Saved" : "Save print"}
          </div>
        </button>
      </div>
    </div>
  );
}
