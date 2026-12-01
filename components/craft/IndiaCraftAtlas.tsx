"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, ArrowRight, Compass, ShieldCheck } from "lucide-react";

interface CraftCluster {
  name: string;
  state: string;
  craft: string;
  slug: string;
  x: number;
  y: number;
  materials: string;
  summary: string;
  giYear: string;
}

const INDIA_CLUSTERS: CraftCluster[] = [
  {
    name: "Kutch",
    state: "Gujarat",
    craft: "Ajrakh Block Print & Rogan Art",
    slug: "kutch",
    x: 118,
    y: 238,
    materials: "Wild indigo, madder root, camel ash, teak stamps",
    summary:
      "Practiced by 9th-generation Khatri families in Ajrakhpur using 16 stages of natural river washing and mineral resist printing.",
    giYear: "GI Protected Cluster",
  },
  {
    name: "Jaipur",
    state: "Rajasthan",
    craft: "Blue Pottery & Sanganeri Prints",
    slug: "jaipur",
    x: 196,
    y: 185,
    materials: "Crushed quartz stone, glass frit, cobalt & copper oxide",
    summary:
      "Lead-free Turko-Persian quartz ceramics shaped entirely without clay and low-fired to achieve unmistakable turquoise brilliance.",
    giYear: "GI Reg. #144",
  },
  {
    name: "Saharanpur",
    state: "Uttar Pradesh",
    craft: "Shisham Wood Lattice Carving",
    slug: "saharanpur",
    x: 238,
    y: 122,
    materials: "Seasoned North Indian rosewood (Dalbergia sissoo)",
    summary:
      "Delicate floral jaali fretwork and brass-inlaid joinery carved with fine hand chisels along the Shivalik foothills.",
    giYear: "GI Reg. #412",
  },
  {
    name: "Varanasi",
    state: "Uttar Pradesh",
    craft: "Banarasi Brocade & Zari Handloom",
    slug: "varanasi",
    x: 312,
    y: 192,
    materials: "Mulberry silk, real silver-gilt zari thread",
    summary:
      "Pit-loom brocades woven on drawlooms requiring months of painstaking shuttle coordination between master weavers.",
    giYear: "GI Reg. #99",
  },
  {
    name: "Madhubani",
    state: "Bihar",
    craft: "Mithila Bharni & Kachni Art",
    slug: "madhubani",
    x: 368,
    y: 175,
    materials: "Handmade rag paper, cow-dung wash, bamboo twigs, soot",
    summary:
      "Sacred narrative folk paintings passed across mother-daughter lineages in Jitwarpur and Ranti with fine nib geometry.",
    giYear: "GI Reg. #37",
  },
  {
    name: "Chanderi",
    state: "Madhya Pradesh",
    craft: "Gossamer Chanderi Silk-Cotton",
    slug: "chanderi",
    x: 234,
    y: 230,
    materials: "Unbleached raw silk warp, fine cotton weft",
    summary:
      "Celebrated since Vedic times for weightless sheer handloom drapes featuring traditional coin and peacock butis.",
    giYear: "GI Reg. #7",
  },
  {
    name: "Bastar",
    state: "Chhattisgarh",
    craft: "Dhokra Lost-Wax Bell Metal",
    slug: "bastar",
    x: 302,
    y: 288,
    materials: "Pure forest beeswax threads, riverbed clay, molten brass",
    summary:
      "Prehistoric Harappan non-ferrous metal casting where each earthen mold is shattered once — guaranteeing every piece is singular.",
    giYear: "GI Reg. #119",
  },
  {
    name: "Pochampally",
    state: "Telangana",
    craft: "Double Ikat Geometric Weave",
    slug: "pochampally",
    x: 242,
    y: 342,
    materials: "Mercerized cotton & silk tied and resist-dyed pre-loom",
    summary:
      "Mathematical precision resist dyeing on warp and weft threads prior to weaving, creating crisp feathered diamond geometry.",
    giYear: "GI Reg. #4",
  },
];

export function IndiaCraftAtlas() {
  const [activeSlug, setActiveSlug] = useState<string>("kutch");
  const active = INDIA_CLUSTERS.find((c) => c.slug === activeSlug) || INDIA_CLUSTERS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left: Cartographic Map of India */}
      <div className="lg:col-span-6 bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-5 sm:p-8 relative overflow-hidden">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-[#7A6A5A] mb-3 border-b border-[#E3D8C6]/70 pb-2">
          <span className="flex items-center gap-1.5 font-semibold text-[#4A3728]">
            <Compass className="w-3.5 h-3.5 text-[#B9613F]" />
            Indian Craft Guild Registry
          </span>
          <span className="font-mono">8 Active GI Clusters</span>
        </div>

        <div className="relative aspect-[5/5] max-w-[440px] mx-auto select-none">
          <svg
            viewBox="0 0 500 500"
            className="w-full h-full"
            role="img"
            aria-label="Interactive map of Indian handcrafted clusters"
          >
            {/* Subtle parchment latitude/longitude grid */}
            <g stroke="#E3D8C6" strokeWidth="0.7" strokeDasharray="3 4" opacity="0.75">
              <line x1="0" y1="125" x2="500" y2="125" />
              <line x1="0" y1="250" x2="500" y2="250" />
              <line x1="0" y1="375" x2="500" y2="375" />
              <line x1="150" y1="0" x2="150" y2="500" />
              <line x1="250" y1="0" x2="250" y2="500" />
              <line x1="350" y1="0" x2="350" y2="500" />
            </g>

            {/* Stylized Cartographic Outline of India */}
            <path
              d="M208,36 L246,42 L268,68 L260,92 L288,118 L318,144 L362,158 L412,152 L442,140 L465,165 L452,196 L422,208 L402,226 L385,204 L375,244 L348,266 L325,302 L292,336 L262,382 L245,428 L228,464 L210,446 L194,404 L180,356 L174,306 L152,272 L116,258 L98,236 L124,218 L120,192 L144,162 L168,128 L190,94 L188,62 Z"
              fill="#ECE3D2"
              stroke="#B9613F"
              strokeWidth="1.5"
              strokeLinejoin="round"
              opacity="0.92"
            />

            {/* Delicate dotted craft trade routes connecting active center */}
            {INDIA_CLUSTERS.map((cluster) => (
              <line
                key={`line-${cluster.slug}`}
                x1={active.x}
                y1={active.y}
                x2={cluster.x}
                y2={cluster.y}
                stroke={cluster.slug === active.slug ? "transparent" : "#B9613F"}
                strokeWidth="0.9"
                strokeDasharray="2 4"
                opacity="0.3"
              />
            ))}

            {/* Cluster Interactive Pins */}
            {INDIA_CLUSTERS.map((cluster) => {
              const isSelected = cluster.slug === active.slug;
              return (
                <g
                  key={cluster.slug}
                  onClick={() => setActiveSlug(cluster.slug)}
                  onMouseEnter={() => setActiveSlug(cluster.slug)}
                  className="cursor-pointer group"
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${cluster.name}, ${cluster.state}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveSlug(cluster.slug);
                    }
                  }}
                >
                  {isSelected && (
                    <circle
                      cx={cluster.x}
                      cy={cluster.y}
                      r="16"
                      fill="#B9613F"
                      opacity="0.18"
                    />
                  )}
                  <circle
                    cx={cluster.x}
                    cy={cluster.y}
                    r={isSelected ? "7.5" : "5"}
                    fill={isSelected ? "#B9613F" : "#FBF8F2"}
                    stroke="#4A3728"
                    strokeWidth={isSelected ? "2" : "1.5"}
                  />
                  <text
                    x={cluster.slug === "kutch" ? cluster.x - 14 : cluster.x}
                    y={cluster.slug === "kutch" ? cluster.y + 4 : cluster.y - 12}
                    textAnchor={cluster.slug === "kutch" ? "end" : "middle"}
                    stroke="#ECE3D2"
                    strokeWidth="3.5"
                    paintOrder="stroke"
                    className={`text-[10px] font-sans ${
                      isSelected ? "fill-[#B9613F] font-bold" : "fill-[#4A3728] font-semibold"
                    }`}
                  >
                    {cluster.name}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Compass Legend */}
          <div className="flex items-center justify-between text-[10px] text-[#7A6A5A] pt-2 border-t border-[#E3D8C6]/60">
            <span>Select a craft cluster pin to inspect provenance</span>
            <span className="font-mono">23°N • 79°E</span>
          </div>
        </div>
      </div>

      {/* Right: Regional Cluster Dossier & Selector */}
      <div className="lg:col-span-6 space-y-6">
        <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3D8C6] pb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B9613F]">
              <MapPin className="w-4 h-4" />
              <span>
                {active.name}, {active.state}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#7C8B6F]/15 text-[#4A3728] text-[11px] font-medium border border-[#7C8B6F]/30">
              <ShieldCheck className="w-3.5 h-3.5 text-[#7C8B6F]" />
              {active.giYear}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#4A3728] font-normal">
              {active.craft}
            </h3>
            <p className="text-sm text-[#7A6A5A] leading-relaxed">{active.summary}</p>
          </div>

          <div className="p-3.5 bg-[#F6F0E6] border border-[#E3D8C6] rounded-craft-sm">
            <span className="text-[10px] uppercase tracking-widest text-[#7A6A5A] font-semibold block mb-1">
              Traditional Raw Materials
            </span>
            <p className="text-xs font-medium text-[#4A3728]">{active.materials}</p>
          </div>

          <div className="pt-1">
            <Link
              href={`/shop?region=${encodeURIComponent(active.slug)}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#B9613F] hover:bg-[#A35334] text-white rounded-craft text-xs font-semibold transition-colors"
            >
              <span>Explore {active.name} Crafts</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* All 8 Cluster Quick Selector Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {INDIA_CLUSTERS.map((cluster) => {
            const isSelected = cluster.slug === active.slug;
            return (
              <button
                key={cluster.slug}
                type="button"
                onClick={() => setActiveSlug(cluster.slug)}
                className={`px-3 py-2.5 rounded-craft border text-left transition-all ${
                  isSelected
                    ? "bg-[#4A3728] text-[#FBF8F2] border-[#4A3728]"
                    : "bg-[#FBF8F2] text-[#4A3728] border-[#E3D8C6] hover:border-[#B9613F]"
                }`}
              >
                <span className="block text-xs font-serif font-semibold leading-tight">
                  {cluster.name}
                </span>
                <span
                  className={`block text-[10px] truncate mt-0.5 ${
                    isSelected ? "text-[#E3D8C6]" : "text-[#7A6A5A]"
                  }`}
                >
                  {cluster.state}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
