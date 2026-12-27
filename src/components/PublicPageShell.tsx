import type { ReactNode } from "react";
import Link from "next/link";
import { ExternalLink, MapPin, MessageCircle, Phone } from "lucide-react";
import { getBusinessContact } from "@/lib/businessInfo";
import { DELIVERY_PAGES, MATERIAL_PAGES } from "@/lib/publicCatalog";
import { SsmLogo } from "@/components/SsmLogo";

export function PublicPageShell({ children }: { children: ReactNode }) {
  const {
    companyName,
    phone,
    fullAddress,
    googleMapsUrl,
    establishedYear,
    telHref,
    createWaUrl,
  } = getBusinessContact();
  const waUrl = createWaUrl(
    `Hello ${companyName}, I would like today's rate and a delivery slot.`
  );

  return (
    <div className="min-h-screen bg-[#F7F2EE] text-[#2B211B]">
      <header className="sticky top-0 z-40 border-b border-[#D6C7BC] bg-[#FAF7F4]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <SsmLogo size="md" variant="light" />
            <span className="whitespace-nowrap font-display text-2xl font-bold tracking-tight text-[#2B211B] sm:text-[26px]">
              {companyName}
            </span>
          </Link>
          <nav className="flex items-center gap-2 text-sm font-semibold">
            <Link
              href="/#quote"
              className="hidden px-3 py-2 text-[#4A3B32] transition hover:text-[#774936] sm:inline"
            >
              Quick Quote
            </Link>
            <a
              href={telHref}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#D6C7BC] bg-white px-3 py-2 text-[#2B211B] transition hover:border-[#774936] hover:text-[#774936]"
            >
              <Phone className="h-4 w-4 text-[#774936]" />
              <span className="hidden sm:inline">Call</span>
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm bg-[#774936] px-3.5 py-2 font-bold text-white transition hover:bg-[#613A2A]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        {children}
      </main>

      <footer className="border-t border-[#42332B] bg-[#2B211B] text-[#FAF7F4]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <p className="font-display text-2xl font-bold">{companyName}</p>
            <p className="mt-2 text-sm leading-relaxed text-[#D6C7BC]">
              Construction material supplier since {establishedYear}. Yard at{" "}
              {fullAddress}. Dispatch {phone}, 6:00 AM to 8:00 PM every day.
            </p>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F0CBB0] hover:text-white hover:underline"
            >
              <MapPin className="h-4 w-4 shrink-0" />
              <span>View Yard on Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-[#F0CBB0]">Materials</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {MATERIAL_PAGES.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={`/materials/${page.slug}`}
                    className="font-medium text-[#E3D5CA] transition hover:text-[#F0CBB0]"
                  >
                    {page.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-[#F0CBB0]">Delivery</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {DELIVERY_PAGES.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={`/delivery/${page.slug}`}
                    className="font-medium text-[#E3D5CA] transition hover:text-[#F0CBB0]"
                  >
                    {page.city}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#quote"
                  className="font-medium text-[#E3D5CA] transition hover:text-[#F0CBB0]"
                >
                  Quick Quote
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
