const LONG_FORM = [
  {
    type: "Research Report",
    title: "The Flip Side Report",
    client: "New Western",
    description:
      "A housing market report I researched and wrote from New Western's data on more than 200,000 investors. Published three times a year and covered by local, national, and industry press.",
    href: "https://www.newwestern.com/real-estate-investing-trends-mid-year-2024/",
  },
  {
    type: "Thought Leadership",
    title: "Independent Investors Play a Critical Role in the Housing Market in 2024",
    client: "Published by Nasdaq",
    description:
      "A housing market article ghostwritten for New Western's president and co-founder.",
    href: "https://www.nasdaq.com/articles/independent-investors-play-a-critical-role-in-the-housing-market-in-2024",
  },
  {
    type: "Thought Leadership",
    title: "Solving the Housing Crisis: What Lawmakers Must Do to Support Investors and Boost Housing Supply",
    client: "Published by BiggerPockets",
    description:
      "A housing policy article ghostwritten for New Western's president and co-founder.",
    href: "https://www.biggerpockets.com/blog/what-lawmakers-can-do-to-spur-housing-growth-and-help-investors",
  },
  {
    type: "SEO Blog",
    title: "Team-Building Ideas for Your Corporate Retreat in the Texas Hill Country",
    client: "Horseshoe Bay Resort",
    description:
      "A search-driven guide for corporate meeting planners: 21 activities, a sample two-night agenda, and answers to the questions planners ask before they book.",
    href: "https://www.hsbresort.com/blog/team-building-ideas-for-your-corporate-retreat-in-the-texas-hill-country/",
  },
  {
    type: "SEO Blog",
    title: "How to Get to Horseshoe Bay, Texas: Airports, Driving Routes & Travel Tips",
    client: "Horseshoe Bay Resort",
    description:
      "A search-driven travel guide with driving routes from three cities, airport options, step-by-step directions, and FAQs for first-time visitors.",
    href: "https://www.hsbresort.com/blog/how-to-get-to-horseshoe-bay-texas-airports-driving-routes-travel-tips/",
  },
  {
    type: "Interview + Script",
    title: "The Investor Story",
    client: "New Western",
    description:
      "A long-form video series. I interviewed each investor, wrote the script, and directed the crew.",
    href: "https://youtu.be/t_WL7tJZ6v0?si=EkNt_CUiJtly4hEI",
  },
];

export default function LongFormSection() {
  return (
    <section id="long-form" className="py-24 px-6 md:px-10 bg-linen">
      <div className="max-w-[1100px] mx-auto">
        <div className="font-body text-[13px] tracking-[3px] uppercase text-accent mb-4 font-semibold">
          Long-Form &amp; Thought Leadership
        </div>
        <h2 className="font-editorial text-[clamp(36px,5vw,56px)] font-normal leading-[1.1] text-charcoal mb-6">
          Start with an expert.{" "}
          <span className="italic text-light">End with a story.</span>
        </h2>
        <p className="text-lg text-med mb-14 font-body font-light leading-relaxed max-w-[640px]">
          Reports, articles, guides, and interviews that take detailed
          subjects and make them clear for the people who need to act on them.
        </p>

        <div className="flex flex-col">
          {LONG_FORM.map((piece) => (
            <a
              key={piece.title}
              href={piece.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group no-underline text-inherit py-8 border-t border-border last:border-b flex flex-col md:flex-row md:items-baseline gap-3 md:gap-10 transition-colors duration-300"
            >
              <div className="md:w-[200px] shrink-0 text-[11px] tracking-[2px] uppercase font-body font-semibold text-accent">
                {piece.type}
              </div>
              <div className="flex-1">
                <h3 className="font-editorial text-2xl text-charcoal mb-2 transition-colors duration-300 group-hover:text-accent">
                  {piece.title}{" "}
                  <span className="text-light transition-all duration-300 group-hover:text-accent">
                    &rarr;
                  </span>
                </h3>
                <div className="text-xs tracking-[1px] uppercase font-body text-light mb-3">
                  {piece.client}
                </div>
                <p className="text-sm leading-relaxed text-med font-body font-light max-w-[640px]">
                  {piece.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
