import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { FeatureStrip } from "./feature-strip";
import { VariantShowcase } from "./variant-showcase";
import { Footer } from "./footer";

export function DarkroomLanding() {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-clip bg-[radial-gradient(circle,_rgb(24,_27,_33)_0%,_rgb(18,_20,_25)_46%,_rgb(13,_15,_19)_74%,_rgb(9,_10,_13)_100%)]">
      <Navbar />
      <Hero />
      <FeatureStrip />
      <VariantShowcase />
      <Footer />
    </div>
  );
}
