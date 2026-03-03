"use client";

import { useState } from "react";
import "@/public/mdi_github.svg";
import "@/public/mdi_discord.svg";
import "@/public/mdi_reddit.svg";
import "@/public/mdi_twitter.svg";


const NAV_LINKS = ["Smart Contracts", "Services", "Solutions", "Roadmap", "Whitepaper"];

const SOCIALS = [
  {
    label: "GitHub",
    href: "#",
    icon: (
      <img src="/mdi_github.svg" alt="GitHub" width="20" height="20" />
    ),
  },
  {
    label: "Discord",
    href: "#",
    icon: (
      <img src="/mdi_discord.svg" alt="Discord" width="20" height="20" />
    ),
  },
  {
    label: "Reddit",
    href: "#",
    icon: (
      <img src="/mdi_reddit.svg" alt="Reddit" width="20" height="20" />
    ),
  },
  {
    label: "Twitter",
    href: "#",
    icon: (
      <img src="/mdi_twitter.svg" alt="Twitter" width="20" height="20" />
    ),
  },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-100 bg-black/85 backdrop-blur-[10px]">
      <div className="max-w-360 mx-auto h-18 flex items-center justify-between  px-5 md:px-8 lg:px-12">

        <a href="/" className="flex items-center">
          <h1 className="text-white font-[var(--font-montserrat)] font-medium text-[24px]">SITE NAME</h1>
        </a>

        <nav className="flex items-center gap-8 max-[900px]:hidden">
          {NAV_LINKS.map((name) => (
            <a
              key={name}
              href="#"
              className="font-clash-grotesk font-normal text-[18px] text-white/85 no-underline transition-colors duration-200 hover:text-white"
            >
              {name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 max-[900px]:hidden">
          {SOCIALS.map(({ label, href, icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="text-white flex opacity-80 transition-opacity duration-200 hover:opacity-100"
            >
              {icon}
            </a>
          ))}
        </div>

        <button
          className="hidden max-[900px]:flex bg-transparent border-none text-white cursor-pointer p-1"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <svg width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div >

      {menuOpen && (
        <div className="bg-black/97 px-5 pt-4 pb-7 flex flex-col gap-5">
          {NAV_LINKS.map((name) => (
            <a
              key={name}
              href="#"
              className="font-[var(--font-montserrat)] font-normal text-[16px] text-white/85 no-underline"
            >
              {name}
            </a>
          ))}
        </div>
      )}
    </header >
  );
}