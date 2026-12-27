import Link from "next/link";
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { getBusinessContact } from "@/lib/businessInfo";
import { FAQ_ITEMS } from "@/lib/faq";
import { getCategories } from "@/lib/categories";
import { getMaterials } from "@/lib/materials";
import { absoluteUrl, materialPagePath } from "@/lib/publicCatalog";
import { siteUrl } from "@/lib/siteUrl";
import { formatVariantLabel } from "@/lib/variantLabel";
import { AboutScrollSection } from "@/components/AboutScrollSection";
import { FaqSection } from "@/components/FaqSection";
import { HeroTruckStage } from "@/components/HeroTruckStage";
import { InteractiveMaterialsSection } from "@/components/InteractiveMaterialsSection";
import { QuoteForm } from "@/components/QuoteForm";
import { SiteHeader } from "@/components/SiteHeader";
import { SsmLogo } from "@/components/SsmLogo";

export const instant = false;

export default async function HomePage() {
  const [materials, categories] = await Promise.all([
    getMaterials(),
    getCategories(),
  ]);

  const {
    companyName,
    alternateName,
    phone,
    whatsappNumber,
    stockAddress,
    fullAddress,
    googleMapsUrl,
    googleMapsEmbedUrl,
    establishedYear,
    telHref,
    waUrl: defaultWaUrl,
  } = getBusinessContact();

  const latestUpdated = materials.reduce((latest, m) => {
    const t = Date.parse(m.updatedAt);
    return Number.isFinite(t) && t > latest ? t : latest;
  }, 0);

  const copyrightYear = latestUpdated
    ? Math.max(2026, new Date(latestUpdated).getUTCFullYear())
    : 2026;

  const formattedUpdated = latestUpdated
    ? new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(latestUpdated))
    : "Today";

  const productItems = materials.flatMap((material) => {
    if (material.variants && material.variants.length > 0) {
      return material.variants.map((variant) => {
        const variantLabel = formatVariantLabel(variant, material.variants!);
        const name = variantLabel
          .toLowerCase()
          .includes(material.name.toLowerCase())
          ? variantLabel
          : `${material.name} - ${variantLabel}`;
        return {
          name,
          description: variant.subtitle,
          price: variant.price,
          unit: variant.unit,
          url: absoluteUrl(materialPagePath(material.id) ?? "/#materials"),
        };
      });
    }
    return [
      {
        name: material.name,
        description: material.subtitle,
        price: material.price,
        unit: material.unit,
        url: absoluteUrl(materialPagePath(material.id) ?? "/#materials"),
      },
    ];
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "Store"],
        "@id": `${siteUrl}/#business`,
        name: companyName,
        alternateName,
        url: `${siteUrl}/`,
        telephone: phone,
        foundingDate: String(establishedYear),
        hasMap: googleMapsUrl,
        sameAs: [googleMapsUrl],
        logo: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/ssm-logo.jpg`,
          width: 1024,
          height: 1024,
        },
        image: `${siteUrl}/images/hero-transport.jpg`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "NGGO Nagar, Maruthi Nagar, Moolapalayam",
          addressLocality: "Erode",
          addressRegion: "Tamil Nadu",
          postalCode: "638002",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "Erode" },
          { "@type": "City", name: "Perundurai" },
          { "@type": "City", name: "Bhavani" },
          { "@type": "City", name: "Gobichettipalayam" },
          { "@type": "City", name: "Chithode" },
          { "@type": "City", name: "Modakurichi" },
          { "@type": "City", name: "Tirupur" },
          { "@type": "City", name: "Namakkal" },
        ],
        knowsAbout: [
          "Construction Materials",
          "M-Sand",
          "P-Sand",
          "Gravel and Blue Metal",
          "Red Clay and Fly Ash Bricks",
          "Cement",
          "Tipper Lorry Transport",
        ],
        description: `Established in ${establishedYear}, ${companyName} is one of the trusted construction material suppliers in Erode — offering tipper transport and daily bulk supply for M-Sand, P-Sand, Gravel (1/2 Jelly, 3/4 Jelly & Chips), Red Clay & Fly Ash Bricks, and UltraTech, Ramco & Priya Cement in and around Erode, Tirupur, and Namakkal.`,
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "06:00",
          closes: "20:00",
        },
        priceRange: "INR 2500-30000",
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#materials`,
        name: `${companyName} Construction Materials & Daily Rates`,
        numberOfItems: productItems.length,
        itemListElement: productItems.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Product",
            name: product.name,
            description: product.description,
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              price: product.price,
              availability: "https://schema.org/InStock",
              url: product.url,
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                priceCurrency: "INR",
                price: product.price,
                unitText: product.unit,
              },
            },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <div id="home" className="min-h-screen overflow-x-clip bg-[#E3D5CA] text-[#2B211B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <SiteHeader
        companyName={companyName}
        phone={phone}
        telHref={telHref}
        defaultWaUrl={defaultWaUrl}
        stockAddress={stockAddress}
        googleMapsUrl={googleMapsUrl}
        formattedUpdated={formattedUpdated}
      />

      <main>
        {/* 1. Centered Real Tipper Truck Scroll-Driven Hero */}
        <HeroTruckStage
          formattedUpdated={formattedUpdated}
          establishedYear={establishedYear}
          phone={phone}
          telHref={telHref}
          defaultWaUrl={defaultWaUrl}
          googleMapsUrl={googleMapsUrl}
        />

        {/* 2. About SSM Transport — Daylight Limestone Shift */}
        <AboutScrollSection
          companyName={companyName}
          establishedYear={establishedYear}
          fullAddress={fullAddress}
        />

        {/* 4. Interactive Material Price Board */}
        <InteractiveMaterialsSection
          materials={materials}
          categories={categories}
          whatsappNumber={whatsappNumber}
          formattedUpdated={formattedUpdated}
        />

        {/* 5. Frequently Asked Questions */}
        <FaqSection />

        {/* 6. Quick Quote & Dispatch Contact + Yard Map */}
        <section
          id="quote"
          className="scroll-mt-16 border-t border-[#D6C7BC] bg-[#E3D5CA] py-16 text-[#2B211B] sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="text-sm font-semibold text-[#774936]">
                Instant Estimate
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#2B211B] sm:text-5xl">
                Request a Quick Quote
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C4D43] sm:text-base">
                Calculate your estimated load cost in seconds using our live
                yard rates, then send your order straight to our dispatch desk
                on WhatsApp for immediate scheduling.
              </p>

              <div className="mt-8 divide-y divide-[#D6C7BC] border border-[#D6C7BC] bg-white">
                <div className="flex items-start gap-3.5 p-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#774936]" />
                  <div>
                    <p className="text-xs font-semibold text-[#5C4D43]">
                      Direct Dispatch Phone
                    </p>
                    <a
                      href={telHref}
                      className="mt-0.5 inline-block font-display text-2xl font-bold text-[#2B211B] tabular-nums transition hover:text-[#774936]"
                    >
                      {phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#774936]" />
                  <div>
                    <p className="text-xs font-semibold text-[#5C4D43]">
                      Dispatch Hours
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#2B211B]">
                      Mon – Sun • 6:00 AM – 8:00 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#774936]" />
                  <div>
                    <p className="text-xs font-semibold text-[#5C4D43]">
                      Stock Yard &amp; Service Areas
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#2B211B]">
                      {fullAddress}
                    </p>
                    <p className="mt-1 text-xs text-[#5C4D43]">
                      Construction material supply across Erode, Perundurai,
                      Bhavani, Tirupur &amp; Namakkal
                    </p>
                    <a
                      href={googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#774936] transition hover:text-[#613A2A] hover:underline"
                    >
                      <span>View Yard on Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QuoteForm
                materials={materials}
                phone={phone}
                whatsappNumber={whatsappNumber}
                companyName={companyName}
              />
            </div>

            <div className="lg:col-span-12">
              <div className="overflow-hidden border border-[#D6C7BC] bg-white p-2">
                <iframe
                  title={`${companyName} Yard Location in Erode`}
                  src={googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-64 w-full border-0 sm:h-72"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Deep Espresso Footer */}
      <footer className="border-t border-[#42332B] bg-[#2B211B] text-[#FAF7F4]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-3.5">
                <SsmLogo size="lg" variant="dark" />
                <span className="font-display text-2xl font-bold text-[#FAF7F4]">
                  {companyName}
                </span>
              </div>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#D6C7BC]">
                Trusted transport &amp; construction material supplier since{" "}
                {establishedYear} — supplying M-Sand, P-Sand, Gravel, Bricks,
                and Cement in and around Erode, Tirupur, and Namakkal.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#F0CBB0]">
                Contact Dispatch
              </h4>
              <div className="mt-3 flex flex-col gap-2.5 text-sm">
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2 font-medium text-[#FAF7F4] tabular-nums transition hover:text-[#F0CBB0]"
                >
                  <Phone className="h-4 w-4 text-[#F0CBB0]" />
                  {phone}
                </a>
                <a
                  href={defaultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-[#FAF7F4] transition hover:text-[#F0CBB0]"
                >
                  <MessageCircle className="h-4 w-4 text-[#F0CBB0]" />
                  Chat on WhatsApp
                </a>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 font-medium text-[#E3D5CA] transition hover:text-[#F0CBB0]"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F0CBB0]" />
                  <span>{fullAddress}</span>
                  <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F0CBB0]" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-[#F0CBB0]">
                Service Hours
              </h4>
              <p className="mt-3 text-sm text-[#FAF7F4]">
                Monday – Sunday: 6:00 AM – 8:00 PM
              </p>
              <p className="mt-1 text-xs text-[#D6C7BC]">
                Advance bookings accepted for early-morning concrete pours.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#42332B] pt-8 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold text-[#F0CBB0]">
                Materials
              </h4>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link
                    href="/materials/m-sand"
                    className="font-medium text-[#E3D5CA] transition hover:text-[#F0CBB0]"
                  >
                    M-Sand rates
                  </Link>
                </li>
                <li>
                  <Link
                    href="/materials/p-sand"
                    className="font-medium text-[#E3D5CA] transition hover:text-[#F0CBB0]"
                  >
                    P-Sand rates
                  </Link>
                </li>
                <li>
                  <Link
                    href="/materials/bricks"
                    className="font-medium text-[#E3D5CA] transition hover:text-[#F0CBB0]"
                  >
                    Brick rates and units
                  </Link>
                </li>
                <li>
                  <Link
                    href="/materials/cement"
                    className="font-medium text-[#E3D5CA] transition hover:text-[#F0CBB0]"
                  >
                    Cement rates
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-[#F0CBB0]">
                Delivery
              </h4>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link
                    href="/delivery/erode"
                    className="font-medium text-[#E3D5CA] transition hover:text-[#F0CBB0]"
                  >
                    Erode, from the Moolapalayam yard
                  </Link>
                </li>
                <li>
                  <Link
                    href="/delivery/tirupur"
                    className="font-medium text-[#E3D5CA] transition hover:text-[#F0CBB0]"
                  >
                    Tirupur, loaded in Erode
                  </Link>
                </li>
                <li>
                  <Link
                    href="/delivery/namakkal"
                    className="font-medium text-[#E3D5CA] transition hover:text-[#F0CBB0]"
                  >
                    Namakkal, loaded in Erode
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#42332B] pt-6 text-xs text-[#E3D5CA] sm:flex-row">
            <p>
              © {copyrightYear} {companyName}. All rights reserved.
            </p>
            <p>Direct Quarry-to-Site Tipper Transport — Est. {establishedYear}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
