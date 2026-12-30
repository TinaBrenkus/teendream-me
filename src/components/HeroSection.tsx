export default function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-10 pt-[120px] pb-20 relative overflow-hidden">
      {/* Decorative glows */}
      <div
        className="hidden sm:block absolute top-[10%] right-0 w-[500px] h-[500px] rounded-full blur-[80px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(224,122,58,0.06) 0%, transparent 70%)",
        }}
      />
      <div
        className="hidden sm:block absolute bottom-[15%] left-[5%] w-[400px] h-[400px] rounded-full blur-[80px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(224,122,58,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-[900px] relative z-10">
        <div className="font-body text-[13px] tracking-[4px] uppercase text-accent mb-6 font-semibold">
          Senior Writer &middot; Brand &middot; B2B Content
        </div>

        <h1 className="font-editorial text-[clamp(48px,7vw,88px)] leading-[1.05] font-normal text-charcoal mb-8">
          I make complicated work{" "}
          <span className="italic text-accent">
            clear, credible, and worth reading.
          </span>
        </h1>

        <p className="text-xl leading-[1.7] text-med max-w-[640px] mb-12 font-body font-light">
          Senior writer with 8+ years building brand voices and content for
          real estate, trade, and consumer companies, after a decade writing
          for live television. I interview the experts, find the story, and
          write it for the people who need it, across web, email, social, and
          long-form.
        </p>

        <div className="flex gap-4 flex-wrap">
          <a
            href="#work"
            className="bg-accent text-white px-8 py-3.5 text-sm font-body tracking-[2px] uppercase font-semibold transition-all duration-300 hover:opacity-90 inline-block"
          >
            See the Work
          </a>
          <a
            href="#process"
            className="bg-transparent text-dark border border-dark/25 px-8 py-3.5 text-sm font-body tracking-[2px] uppercase font-medium transition-all duration-300 hover:border-dark/50 inline-block"
          >
            How I Use AI
          </a>
        </div>
      </div>
    </section>
  );
}
