const CONTACT_LINKS = [
  {
    label: "Email",
    value: "tinalbrenkus@gmail.com",
    href: "mailto:tinalbrenkus@gmail.com",
  },
  {
    label: "Phone",
    value: "310-867-3732",
    href: "tel:3108673732",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/tinabrenkus",
    href: "https://linkedin.com/in/tinabrenkus",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 px-6 md:px-10 bg-cream">
      <div className="max-w-[1100px] mx-auto">
        <div className="font-body text-[13px] tracking-[4px] uppercase text-accent mb-8 font-semibold">
          Contact
        </div>

        <div className="flex gap-10 flex-wrap">
          {CONTACT_LINKS.map((link) => (
            <div key={link.label}>
              <div className="text-[11px] tracking-[2px] uppercase text-light mb-1.5 font-body">
                {link.label}
              </div>
              <a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="text-dark no-underline text-[15px] font-body border-b border-transparent hover:border-accent transition-colors duration-300"
              >
                {link.value}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
