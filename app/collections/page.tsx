import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export default function CollectionsPage() {
  const collections = [
    {
      title: "Desert Indigo & Madder: Kutch Ajrakh",
      region: "Kutch, Gujarat",
      desc: "16-stage resist block printed textiles made using teak wood stamps and natural river mineral dyes.",
      image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
      query: "Ajrakh",
    },
    {
      title: "Folk Sacred Linework: Mithila Madhubani",
      region: "Madhubani, Bihar",
      desc: "Ritual paintings made on handmade cotton rag paper washed in cow-dung and painted using bamboo twigs.",
      image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
      query: "Madhubani",
    },
    {
      title: "4,000-Year Harappan Bronze: Bastar Dhokra",
      region: "Bastar, Chhattisgarh",
      desc: "Prehistoric lost-wax bell metal casting using pure beeswax coils and furnace molten brass scrap.",
      image: "https://images.unsplash.com/photo-1590736704728-f4730bb30770?auto=format&fit=crop&w=800&q=80",
      query: "Dhokra",
    },
    {
      title: "Cobalt & Turquoise: Jaipur Quartz Blue Pottery",
      region: "Jaipur, Rajasthan",
      desc: "Lead-free ceramic art created without natural clay using quartz stone powder, Fuller earth, and copper oxides.",
      image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80",
      query: "Pottery",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-[#E3D8C6] pb-6 space-y-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
          Geographical Heritage Curations
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-[#4A3728]">
          Regional Craft Collections
        </h1>
        <p className="text-sm text-[#7A6A5A] max-w-2xl">
          Explore India&apos;s living craft clusters. Each collection represents centuries of technique
          preserved by master artisan lineages.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {collections.map((col, idx) => (
          <div
            key={idx}
            className="group bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft overflow-hidden shadow-craft hover:border-[#B9613F] transition-all"
          >
            <div className="relative h-64 overflow-hidden bg-[#ECE3D2]">
              <img
                src={col.image}
                alt={col.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#E3D8C6] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#B9613F]" />
                  {col.region}
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">
                  {col.title}
                </h2>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-[#7A6A5A] leading-relaxed">{col.desc}</p>
              <div className="pt-2">
                <Link
                  href={`/shop?q=${encodeURIComponent(col.query)}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#B9613F] hover:text-[#A35334]"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
