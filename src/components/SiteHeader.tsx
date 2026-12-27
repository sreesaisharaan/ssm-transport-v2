"use client";

import { useEffect, useState } from "react";
import {
  Clock,
  ExternalLink,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { SsmLogo } from "@/components/SsmLogo";

interface SiteHeaderProps {
  companyName: string;
  phone: string;
  telHref: string;
  defaultWaUrl: string;
  stockAddress: string;
  googleMapsUrl: string;
  formattedUpdated: string;
}

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#materials", label: "Products & Rates" },
  { href: "#faq", label: "FAQ" },
  { href: "#quote", label: "Quick Quote" },
];

export function SiteHeader({
  companyName,
  phone,
  telHref,
  defaultWaUrl,
  stockAddress,
  googleMapsUrl,
  formattedUpdated,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mobileOpen]);

  return (
    <>
      {/* Top Dispatch Strip — warm sand matching brand identity */}
      <div className="border-b border-[#D6C7BC] bg-[#E3D5CA] text-[11px] text-[#4A3B32] sm:text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-3 py-1.5 sm:px-6 sm:py-2 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 sm:gap-x-5">
            <a
              href={telHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#2B211B] tabular-nums transition hover:text-[#774936]"
            >
              <Phone className="h-3 w-3 text-[#774936] sm:h-3.5 sm:w-3.5" />
              {phone}
            </a>
            <span className="hidden items-center gap-1.5 text-[#4A3B32] sm:inline-flex">
              <Clock className="h-3.5 w-3.5 text-[#774936]" />
              Mon – Sun: 6:00 AM – 8:00 PM
            </span>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#2B211B] transition hover:text-[#774936]"
            >
              <MapPin className="h-3 w-3 shrink-0 text-[#774936] sm:h-3.5 sm:w-3.5" />
              <span className="truncate max-w-[180px] sm:max-w-none">
                Stock Yard: {stockAddress}
              </span>
              <ExternalLink className="h-2.5 w-2.5 shrink-0 text-[#774936] sm:h-3 sm:w-3" />
            </a>
          </div>
          <div className="hidden items-center gap-2 text-[#4A3B32] md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#774936]" />
            <span>
              Direct Quarry-to-Site Delivery — Rates Updated {formattedUpdated}
            </span>
          </div>
        </div>
      </div>

      {/* Sticky Architectural Navbar — warm alabaster + chestnut brown CTA */}
      <header className="sticky top-0 z-50 border-b border-[#D6C7BC] bg-[#FAF7F4]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[62px] max-w-7xl items-center justify-between gap-1.5 px-2.5 min-[375px]:gap-2 min-[375px]:px-3 sm:h-[74px] sm:gap-3 sm:px-6 lg:px-8">
          <a
            href="#home"
            className="flex shrink-0 items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#774936] min-[375px]:gap-2 sm:gap-2.5"
          >
            <SsmLogo
              size="sm"
              variant="light"
              className="!h-8 !w-8 min-[375px]:!h-10 min-[375px]:!w-10 sm:!h-12 sm:!w-12"
            />
            <span className="whitespace-nowrap font-display text-[17px] font-bold tracking-tight text-[#2B211B] min-[375px]:text-xl sm:text-[26px]">
              {companyName}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 text-[15px] font-medium text-[#4A3B32] lg:flex lg:gap-7"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap py-1 transition hover:text-[#774936]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-1 min-[375px]:gap-1.5 sm:gap-2">
            <a
              href={telHref}
              aria-label={`Call ${phone}`}
              className="inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-sm border border-[#D6C7BC] bg-white text-xs font-semibold text-[#2B211B] transition hover:border-[#774936] hover:text-[#774936] sm:w-auto sm:px-3.5 sm:text-sm"
            >
              <Phone className="h-3.5 w-3.5 text-[#774936] sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Call Now</span>
            </a>
            <a
              href={defaultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1 rounded-sm bg-[#774936] px-2 text-[11px] font-bold text-white transition hover:bg-[#613A2A] min-[375px]:gap-1.5 min-[375px]:px-2.5 min-[375px]:text-xs sm:px-4 sm:text-sm"
            >
              <MessageCircle
                className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
                strokeWidth={2.3}
              />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#D6C7BC] bg-white text-[#2B211B] transition hover:border-[#774936] hover:text-[#774936] lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Tablet & Mobile Dropdown Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#D6C7BC] bg-[#FAF7F4] px-4 py-3 shadow-2xl lg:hidden">
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col divide-y divide-[#E7DDD5]"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-base font-medium text-[#2B211B] transition hover:text-[#774936]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <p className="mt-2 border-t border-[#E7DDD5] pt-2.5 text-xs text-[#5C4D43]">
              Mon – Sun: 6:00 AM – 8:00 PM • Rates Updated {formattedUpdated}
            </p>
          </div>
        )}
      </header>
    </>
  );
}
