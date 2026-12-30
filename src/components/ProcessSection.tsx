const STEPS = [
  {
    title: "Getting up to speed",
    body: "On a new subject, I use it to map the landscape fast: how competitors talk, what customers ask, where the jargon is. Then I check anything factual against the source.",
  },
  {
    title: "Finding range",
    body: "I\u2019ll generate thirty directions for a headline to find the three worth writing properly. I write those three myself.",
  },
  {
    title: "Pressure-testing",
    body: "I ask it to read a draft as a skeptical customer, a legal reviewer, or someone who has never heard of the product. It catches what I\u2019ve stopped seeing.",
  },
  {
    title: "Versioning",
    body: "Once a piece is approved, it helps me adapt it across channels and lengths. I read every version before it goes anywhere.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-[120px] px-6 md:px-10 bg-cream">
      <div className="max-w-[1100px] mx-auto">
        <div className="font-body text-[13px] tracking-[4px] uppercase text-accent mb-4 font-semibold">
          How I Use AI
        </div>
        <h2 className="font-editorial text-[clamp(36px,5vw,56px)] font-normal leading-[1.1] text-charcoal mb-4">
          AI is in my process.{" "}
          <span className="text-light">The judgment is mine.</span>
        </h2>
        <p className="text-lg text-med max-w-[640px] mb-16 font-body font-light leading-relaxed">
          I use AI in my writing every day. Here is where it earns its place,
          and where I don&rsquo;t let it in.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STEPS.map((step) => (
            <div
              key={step.title}
              className="p-8 bg-[#FFFBF5] border border-border"
            >
              <h3 className="text-2xl font-normal font-editorial mb-3 text-charcoal">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-med font-body font-light">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        <p className="text-[17px] leading-[1.8] text-med font-editorial max-w-[760px] mt-14">
          What stays with me: the idea, the voice, the facts, and the last pass
          on every line. A model can write a sentence that sounds right.
          Knowing whether it is right for this brand and this reader is the
          job.
        </p>
      </div>
    </section>
  );
}
