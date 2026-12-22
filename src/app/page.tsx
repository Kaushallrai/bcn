import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BirdPreloader } from "@/components/home/BirdPreloader";
import { HeroCinematic } from "@/components/home/HeroCinematic";

export default function HomePage() {
  return (
    <>
      <BirdPreloader />
      <Navbar />
      <main>
        <HeroCinematic />

        {/* Atmospheric continuation band so scroll parallax & sticky navbar can be experienced cleanly */}
        <section
          data-nav-theme="light"
          className="bg-parchment text-ink py-28 md:py-36 px-6 sm:px-10"
        >
          <div className="mx-auto max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-t border-border pt-12">
            <div className="lg:col-span-4 space-y-3">
              <p className="font-sans text-xs uppercase tracking-[0.22em] text-mist">
                01 · Bird Conservation Nepal
              </p>
              <p className="font-nepali text-lg text-forest">
                नेपाल पंक्षी संरक्षण संघ · १९८२
              </p>
            </div>
            <div className="lg:col-span-8 space-y-6">
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-tight text-ink">
                Working alongside Nepal&apos;s communities to safeguard birds,
                wetlands, and Himalayan forests since 1982.
              </h2>
              <p className="text-mist text-base md:text-lg max-w-2xl leading-relaxed">
                As the official BirdLife International Partner in Nepal, Bird
                Conservation Nepal combines four decades of ornithological
                research with grassroots habitat stewardship from the Terai
                plains to trans-Himalayan valleys.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
