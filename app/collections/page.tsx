import React from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { CraftImage } from "@/components/craft/CraftImage";

export default function CollectionsPage() {
  const collections = [
    {
      title: "Desert Indigo & Madder: Kutch Ajrakh",
      region: "Kutch, Gujarat",
      desc: "16-stage resist block printed textiles crafted with carved teak wood stamps, fermented iron black, and wild river mineral dyes.",
      image: "/images/story-ajrakh-workshop.jpg",
      query: "Ajrakh",
    },
    {
      title: "Sacred Folk Linework: Mithila Madhubani",
      region: "Madhubani, Bihar",
      desc: "Narrative folk paintings created on handmade cotton rag paper washed in cow-dung and painted with bamboo nibs.",
      image: "/images/cat-paintings.jpg",
      query: "Madhubani",
    },
    {
      title: "Lost-Wax Bronze Tradition: Bastar Dhokra",
      region: "Bastar, Chhattisgarh",
      desc: "Prehistoric cire perdue bell metal casting shaped with hand-rolled forest beeswax coils and cast inside earthen hearths.",
      image: "/images/cat-brass.jpg",
      query: "Dhokra",
    },
    {
      title: "Cobalt & Turquoise: Jaipur Quartz Pottery",
      region: "Jaipur, Rajasthan",
      desc: "Lead-free glazed ceramics crafted without clay from crushed quartz stone powder, Multani mitti, and mineral cobalt oxide.",
      image: "/images/cat-pottery.jpg",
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
          Explore India&apos;s living craft clusters. Each regional discipline carries soil,
          climate, and botanical pigments specific to its guild lineage.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {collections.map((col, idx) => (
          <article
            key={idx}
            className="group bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft overflow-hidden hover:border-[#B9613F] transition-colors flex flex-col"
          >
            <div className="relative h-72 overflow-hidden bg-[#ECE3D2]">
              <CraftImage
                src={col.image}
                alt={col.title}
                className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>

            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="text-[11px] uppercase font-semibold tracking-wider text-[#B9613F] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {col.region}
                </span>
                <h2 className="font-serif text-2xl font-normal text-[#4A3728] leading-snug">
                  {col.title}
                </h2>
                <p className="text-sm text-[#7A6A5A] leading-relaxed">{col.desc}</p>
              </div>

              <div className="pt-3 border-t border-[#E3D8C6]/70">
                <Link
                  href={`/shop?q=${encodeURIComponent(col.query)}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#B9613F] hover:text-[#A35334]"
                >
                  <span>Explore {col.query} Works</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
