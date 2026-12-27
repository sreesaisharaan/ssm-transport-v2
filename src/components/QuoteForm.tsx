"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  Calculator,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  User,
} from "lucide-react";
import type { Material } from "@/lib/materials";
import { formatVariantLabel } from "@/lib/variantLabel";

interface QuoteFormProps {
  materials: Material[];
  phone: string;
  whatsappNumber: string;
  companyName: string;
}

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

interface SubmittedOrder {
  customerName: string;
  customerPhone: string;
  materialName: string;
  unit: string;
  quantity: number;
  total: number;
  location: string;
  waUrl: string;
}

export function QuoteForm({
  materials,
  phone,
  whatsappNumber,
  companyName,
}: QuoteFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [materialId, setMaterialId] = useState(materials[0]?.id ?? "");
  const [variantId, setVariantId] = useState(
    materials[0]?.variants?.[0]?.id ?? ""
  );
  const [quantity, setQuantity] = useState("1");
  const [location, setLocation] = useState("");
  const [submitted, setSubmitted] = useState<SubmittedOrder | null>(null);

  const selectedMaterial = useMemo(
    () => materials.find((m) => m.id === materialId) ?? materials[0],
    [materials, materialId]
  );

  const variants = selectedMaterial?.variants ?? [];
  const hasVariants = variants.length > 0;
  const activeVariant = hasVariants
    ? variants.find((v) => v.id === variantId) ?? variants[0]
    : null;

  const activePrice = activeVariant
    ? activeVariant.price
    : selectedMaterial?.price ?? 0;
  const activeUnit = activeVariant
    ? activeVariant.unit
    : selectedMaterial?.unit ?? "Units";
  const activeVariantLabel = activeVariant
    ? formatVariantLabel(activeVariant, variants)
    : null;
  const activeLabel = selectedMaterial
    ? activeVariantLabel
      ? `${selectedMaterial.name} — ${activeVariantLabel}`
      : selectedMaterial.name
    : "";

  const parsedQty = Math.max(0, Number.parseFloat(quantity) || 0);
  const estimatedTotal = selectedMaterial ? activePrice * parsedQty : 0;

  const handleMaterialChange = (nextId: string) => {
    setMaterialId(nextId);
    const nextMaterial = materials.find((m) => m.id === nextId);
    setVariantId(nextMaterial?.variants?.[0]?.id ?? "");
  };

  const cleanWa = whatsappNumber.replace(/\D/g, "");
  const telHref = `tel:${phone.replace(/[^\d+]/g, "")}`;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedMaterial || parsedQty <= 0) return;

    const total = Math.round(activePrice * parsedQty);
    const lines = [
      `Hello ${companyName}, I would like to request a quote/order:`,
      `• Material: ${activeLabel} (${inrFormatter.format(activePrice)} / ${activeUnit})`,
      `• Quantity: ${parsedQty} × ${activeUnit}`,
      `• Estimated Total: ${inrFormatter.format(total)}`,
      `• Name: ${customerName.trim()}`,
      `• Phone: ${customerPhone.trim()}`,
      `• Delivery Location: ${location.trim()}`,
    ];
    const waUrl = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    setSubmitted({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      materialName: activeLabel,
      unit: activeUnit,
      quantity: parsedQty,
      total,
      location: location.trim(),
      waUrl,
    });

    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  if (submitted) {
    return (
      <div className="border border-[#15803D]/40 bg-white p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#15803D]/10 text-[#15803D]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold text-[#2B211B]">
              Quote Request Ready on WhatsApp
            </h3>
            <p className="mt-1 text-sm text-[#5C4D43]">
              We&apos;ve opened WhatsApp with your order details. If it
              didn&apos;t open automatically, use the button below or call us
              directly.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-3 border border-[#D6C7BC] bg-[#FAF7F4] p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold text-[#5C4D43]">Customer</dt>
            <dd className="mt-0.5 font-semibold text-[#2B211B]">
              {submitted.customerName}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-[#5C4D43]">Phone</dt>
            <dd className="mt-0.5 font-semibold text-[#2B211B] tabular-nums">
              {submitted.customerPhone}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-[#5C4D43]">
              Material &amp; Qty
            </dt>
            <dd className="mt-0.5 font-semibold text-[#2B211B]">
              {submitted.materialName} — {submitted.quantity} × {submitted.unit}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-[#5C4D43]">
              Estimated Total
            </dt>
            <dd className="mt-0.5 font-display text-2xl font-bold text-[#774936] tabular-nums">
              {inrFormatter.format(submitted.total)}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-semibold text-[#5C4D43]">
              Delivery Location
            </dt>
            <dd className="mt-0.5 font-medium text-[#2B211B]">
              {submitted.location}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={submitted.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#774936] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#613A2A]"
          >
            <MessageCircle className="h-4 w-4" />
            Open WhatsApp Again
          </a>
          <a
            href={telHref}
            className="flex flex-1 items-center justify-center gap-2 rounded-sm border border-[#774936] bg-white px-5 py-3 text-sm font-semibold text-[#774936] transition hover:bg-[#774936] hover:text-white"
          >
            <Phone className="h-4 w-4" />
            Call {phone}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C4D43] transition hover:text-[#774936] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Modify or send another quote
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-[#D6C7BC] bg-white p-5 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Name */}
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-[#2B211B]">
            Your Name
          </span>
          <div className="relative">
            <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E7D72]" />
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="e.g. Karthik Kumar"
              className="w-full rounded-sm border border-[#D6C7BC] bg-[#FAF7F4] py-3 pl-10 pr-4 text-base text-[#2B211B] placeholder-[#9B8B80] outline-none transition focus:border-[#774936] focus:bg-white sm:text-sm"
            />
          </div>
        </label>

        {/* Phone */}
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-[#2B211B]">
            Phone Number
          </span>
          <div className="relative">
            <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E7D72]" />
            <input
              type="tel"
              required
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="+91 98423 13766"
              className="w-full rounded-sm border border-[#D6C7BC] bg-[#FAF7F4] py-3 pl-10 pr-4 text-base text-[#2B211B] placeholder-[#9B8B80] outline-none transition focus:border-[#774936] focus:bg-white sm:text-sm"
            />
          </div>
        </label>

        {/* Material */}
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-[#2B211B]">
            Select Material
          </span>
          <select
            value={selectedMaterial?.id ?? ""}
            onChange={(e) => handleMaterialChange(e.target.value)}
            required
            className="w-full rounded-sm border border-[#D6C7BC] bg-[#FAF7F4] px-4 py-3 text-base text-[#2B211B] outline-none transition focus:border-[#774936] focus:bg-white sm:text-sm"
          >
            {materials.map((m) => {
              const cheapest =
                m.variants && m.variants.length > 0
                  ? m.variants.reduce((best, variant) =>
                      variant.price < best.price ? variant : best
                    )
                  : null;
              const label = cheapest
                ? `${m.name} — from ${inrFormatter.format(cheapest.price)} / ${cheapest.unit}`
                : `${m.name} — ${inrFormatter.format(m.price)} / ${m.unit}`;
              return (
                <option key={m.id} value={m.id}>
                  {label}
                </option>
              );
            })}
          </select>
        </label>

        {/* Variant / Brand */}
        {hasVariants && (
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-[#2B211B]">
              Select Variant / Brand
            </span>
            <select
              value={activeVariant?.id ?? ""}
              onChange={(e) => setVariantId(e.target.value)}
              required
              className="w-full rounded-sm border border-[#D6C7BC] bg-[#FAF7F4] px-4 py-3 text-base text-[#2B211B] outline-none transition focus:border-[#774936] focus:bg-white sm:text-sm"
            >
              {variants.map((v) => (
                <option key={v.id} value={v.id}>
                  {formatVariantLabel(v, variants)} — {inrFormatter.format(v.price)} / {v.unit}
                </option>
              ))}
            </select>
          </label>
        )}

        {/* Quantity */}
        <label className={hasVariants ? "block sm:col-span-2" : "block"}>
          <span className="mb-1.5 block text-xs font-semibold text-[#2B211B]">
            Quantity ({activeUnit})
          </span>
          <input
            type="number"
            min="1"
            step="any"
            required
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full rounded-sm border border-[#D6C7BC] bg-[#FAF7F4] px-4 py-3 text-base text-[#2B211B] tabular-nums outline-none transition focus:border-[#774936] focus:bg-white sm:text-sm"
          />
        </label>

        {/* Delivery Location */}
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-xs font-semibold text-[#2B211B]">
            Delivery Location / Site Address
          </span>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#8E7D72]" />
            <textarea
              required
              rows={2}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Area, landmark, or site address for tipper unloading"
              className="w-full resize-none rounded-sm border border-[#D6C7BC] bg-[#FAF7F4] py-3 pl-10 pr-4 text-base text-[#2B211B] placeholder-[#9B8B80] outline-none transition focus:border-[#774936] focus:bg-white sm:text-sm"
            />
          </div>
        </label>
      </div>

      {/* Live Espresso Estimate Bar */}
      <div className="mt-6 flex flex-col gap-3 bg-[#2B211B] p-4 text-[#FAF7F4] sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#774936] text-white">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#F0CBB0]">
              Estimated Total
            </p>
            <p className="text-xs text-[#E3D5CA] tabular-nums">
              {selectedMaterial
                ? `${inrFormatter.format(activePrice)} × ${parsedQty} (${activeUnit})`
                : "Select a material"}
            </p>
          </div>
        </div>
        <div className="font-display text-3xl font-bold tracking-tight text-[#F0CBB0] tabular-nums sm:text-4xl">
          {inrFormatter.format(estimatedTotal)}
        </div>
      </div>

      <p className="mt-2.5 text-[11px] text-[#5C4D43]">
        * Final amount confirmed on WhatsApp or call based on unloading site
        distance and exact load weight.
      </p>

      {/* Actions */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#774936] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#613A2A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#774936] cursor-pointer"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
          Send Quote on WhatsApp
        </button>
        <a
          href={telHref}
          className="flex items-center justify-center gap-2 rounded-sm border border-[#774936] bg-white px-5 py-3.5 text-sm font-semibold text-[#774936] transition hover:bg-[#774936] hover:text-white"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
      </div>
    </form>
  );
}
