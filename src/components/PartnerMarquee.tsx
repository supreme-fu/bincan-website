import React from "react";
import { assetUrl } from "@/lib/assets";

interface PartnerBrand {
  id: string;
  name: string;
  alt: string;
  logoSrc: string;
  width: number;
  height: number;
  imgClassName?: string;
}

const PARTNER_BRANDS: PartnerBrand[] = [
  {
    id: "wanglaoji",
    name: "1828 Wanglaoji",
    alt: "1828 Wanglaoji Herbal Tea official logo",
    logoSrc: "/images/partners/wanglaoji.webp",
    width: 140,
    height: 140,
    imgClassName: "max-h-16 max-w-[132px]",
  },
  {
    id: "chagee",
    name: "CHAGEE",
    alt: "CHAGEE official logo",
    logoSrc: "/images/partners/chagee.webp",
    width: 140,
    height: 140,
    imgClassName: "max-h-16 max-w-[136px]",
  },
  {
    id: "gongcha",
    name: "Gong cha",
    alt: "Gong cha official logo",
    logoSrc: "/images/partners/gongcha.svg",
    width: 140,
    height: 140,
    imgClassName: "max-h-16 max-w-[132px]",
  },
  {
    id: "yinggehun",
    name: "HERO TEA (Yinggehun)",
    alt: "HERO TEA Yinggehun official logo",
    logoSrc: "/images/partners/yinggehun.webp",
    width: 170,
    height: 92,
    imgClassName: "max-h-13 max-w-[152px]",
  },
  {
    id: "baoshifu",
    name: "Bao's Pastry",
    alt: "Bao's Pastry official logo",
    logoSrc: "/images/partners/baoshifu.webp",
    width: 140,
    height: 140,
    imgClassName: "max-h-16 max-w-[132px]",
  },
  {
    id: "baozhe",
    name: "Baozhe Sugarcane Tea",
    alt: "Baozhe Sugarcane Tea official logo",
    logoSrc: "/images/partners/baozhe.webp",
    width: 160,
    height: 100,
    imgClassName: "max-h-14 max-w-[148px]",
  },
  {
    id: "maishangqiutian",
    name: "Maishang Qiutian (MAXSCHAL)",
    alt: "Maishang Qiutian MAXSCHAL official logo",
    logoSrc: "/images/partners/maishangqiutian.svg",
    width: 180,
    height: 60,
    imgClassName: "max-h-14 max-w-[164px]",
  },
  {
    id: "furilankuang",
    name: "Looking Float (Furi Blue Mine)",
    alt: "Looking Float Furi Blue Mine official logo",
    logoSrc: "/images/partners/furilankuang.svg",
    width: 180,
    height: 60,
    imgClassName: "max-h-14 max-w-[164px]",
  },
];

function PartnerLogoCard({ brand }: { brand: PartnerBrand }) {
  return (
    <div
      title={brand.name}
      className="group flex h-24 w-48 shrink-0 items-center justify-center rounded-2xl border border-slate-200/90 bg-white px-5 py-3 shadow-xs transition duration-300 hover:-translate-y-0.5 hover:border-bincan-300 hover:shadow-md sm:w-52"
    >
      <img
        src={assetUrl(brand.logoSrc)}
        alt={brand.alt}
        width={brand.width}
        height={brand.height}
        decoding="async"
        className={`w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${
          brand.imgClassName ?? "max-h-15 max-w-[144px]"
        }`}
      />
    </div>
  );
}

export function PartnerMarquee({ compact = false }: { compact?: boolean }) {
  return (
    <section
      aria-labelledby="trusted-partners-heading"
      className={`border-b border-slate-200/80 bg-gradient-to-b from-white via-glacier-50/40 to-white ${
        compact ? "py-12" : "py-14 sm:py-16"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-bincan-600">
            Partners
          </p>
          <h2
            id="trusted-partners-heading"
            className="mt-1 text-xl font-extrabold tracking-tight text-arctic-900 sm:text-2xl"
          >
            Trusted by Leading Brands
          </h2>
        </div>
      </div>

      {/* Seamless Infinite Flowing Dual-Track Marquee */}
      <div className="partner-marquee-viewport mx-auto max-w-[1600px]">
        <div className="partner-marquee-track py-2">
          {/* Primary Accessible Track */}
          <ul className="flex shrink-0 items-center gap-5 pr-5">
            {PARTNER_BRANDS.map((brand) => (
              <li key={brand.id}>
                <PartnerLogoCard brand={brand} />
              </li>
            ))}
          </ul>

          {/* Seamless Cloned Loop Track (Hidden from Screen Readers) */}
          <ul
            aria-hidden="true"
            className="partner-marquee-duplicate flex shrink-0 items-center gap-5 pr-5"
          >
            {PARTNER_BRANDS.map((brand) => (
              <li key={`${brand.id}-dup`}>
                <PartnerLogoCard brand={brand} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
