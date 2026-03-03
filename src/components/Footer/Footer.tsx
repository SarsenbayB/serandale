"use client";

const NAV_LINKS = ["Smart Contracts", "Services", "Solutions", "Roadmap", "Whitepaper"];

const SOCIALS = [
  {
    label: "GitHub",
    href: "#",
    icon: <img src="/mdi_github.svg" alt="GitHub" width="20" height="20" />,
  },
  {
    label: "Discord",
    href: "#",
    icon: <img src="/mdi_discord.svg" alt="Discord" width="20" height="20" />,
  },
  {
    label: "Reddit",
    href: "#",
    icon: <img src="/mdi_reddit.svg" alt="Reddit" width="20" height="20" />,
  },
  {
    label: "Twitter",
    href: "#",
    icon: <img src="/mdi_twitter.svg" alt="Twitter" width="20" height="20" />,
  },
];

const CONTACTS = [
  { label: "Email", value: "hello@sitename.io", href: "mailto:hello@sitename.io" },
  { label: "Telegram", value: "@sitename", href: "https://t.me/sitename" },
  { label: "Support", value: "support@sitename.io", href: "mailto:support@sitename.io" },
];

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10 overflow-hidden">
      {/* Subtle gradient glow at top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-[1px] pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(92,36,255,0.6), rgba(255,59,255,0.4), transparent)",
        }}
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-24 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(92,36,255,0.12) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />

      <div className="max-w-360 mx-auto px-5 md:px-8 lg:px-12 pt-14 pb-8">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 mb-12">

          {/* Brand column */}
          <div className="flex flex-col gap-4">
            <a href="/" className="inline-block">
              <h2 className="text-white font-[var(--font-montserrat)] font-medium text-[22px] tracking-wide">
                SITE NAME
              </h2>
            </a>
            <p
              className="font-[var(--font-montserrat)] font-normal text-white/50 leading-relaxed"
              style={{ fontSize: "14px", maxWidth: "260px" }}
            >
              Fast blockchain with 120K TPS and AI-based data security. Building the decentralised future.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-4 mt-2">
              {SOCIALS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-white flex opacity-50 transition-opacity duration-200 hover:opacity-100"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation column */}
          <div className="flex flex-col gap-3">
            <span
              className="font-[var(--font-montserrat)] font-medium text-white/40 uppercase tracking-[0.12em] mb-1"
              style={{ fontSize: "11px" }}
            >
              Navigation
            </span>
            {NAV_LINKS.map((name) => (
              <a
                key={name}
                href="#"
                className="font-[var(--font-montserrat)] font-normal text-white/70 no-underline transition-colors duration-200 hover:text-white w-fit"
                style={{ fontSize: "15px" }}
              >
                {name}
              </a>
            ))}
          </div>

          {/* Contacts column */}
          <div className="flex flex-col gap-3">
            <span
              className="font-[var(--font-montserrat)] font-medium text-white/40 uppercase tracking-[0.12em] mb-1"
              style={{ fontSize: "11px" }}
            >
              Contacts
            </span>
            {CONTACTS.map(({ label, value, href }) => (
              <div key={label} className="flex flex-col gap-0.5">
                <span
                  className="font-[var(--font-montserrat)] text-white/35"
                  style={{ fontSize: "11px", letterSpacing: "0.08em" }}
                >
                  {label}
                </span>
                <a
                  href={href}
                  className="font-[var(--font-montserrat)] font-normal text-white/70 no-underline transition-colors duration-200 hover:text-white w-fit"
                  style={{ fontSize: "15px" }}
                >
                  {value}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-white/10 mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <span
            className="font-[var(--font-montserrat)] text-white/30"
            style={{ fontSize: "13px" }}
          >
            © {new Date().getFullYear()} SITE NAME. All rights reserved.
          </span>
          <div className="flex items-center gap-5">
            {["Privacy Policy", "Terms of Use"].map((item) => (
              <a
                key={item}
                href="#"
                className="font-[var(--font-montserrat)] text-white/30 no-underline transition-colors duration-200 hover:text-white/60"
                style={{ fontSize: "13px" }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}