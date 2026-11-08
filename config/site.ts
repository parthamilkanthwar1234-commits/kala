export const SITE_NAME = "Hastkala";
export const SITE_TAGLINE = "Authentic Indian Handcrafted Heritage";
export const SITE_DESCRIPTION =
  "A multi-seller marketplace empowering independent Indian artisans, master craftspeople, and heritage handloom collectives to share their generational craft directly with discerning patrons worldwide.";

export const SITE_CONFIG = {
  name: SITE_NAME,
  tagline: SITE_TAGLINE,
  description: SITE_DESCRIPTION,
  currency: {
    symbol: "₹",
    code: "INR",
  },
  platformCommissionPercent: Number(process.env.NEXT_PUBLIC_PLATFORM_COMMISSION_PERCENT || 10),
  supportEmail: "namaste@hastkala.in",
  supportPhone: "+91 (0) 11 4982 7200",
  address: "Crafts Village, Hauz Khas, New Delhi 110016, India",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Shop All", href: "/shop" },
    { label: "Artisans", href: "/artisans" },
    { label: "Regional Collections", href: "/collections" },
    { label: "Discover Reels", href: "/discover" },
  ],
  sellerLinks: {
    portal: "/seller",
    onboarding: "/seller/onboard",
    dashboard: "/seller/dashboard",
  },
  craftCategories: [
    { id: "textiles", name: "Handloom & Textiles", count: 86, slug: "textiles", icon: "Shirt" },
    { id: "pottery", name: "Terracotta & Clayware", count: 52, slug: "pottery", icon: "Flower2" },
    { id: "brass-metal", name: "Dhokra & Brass Craft", count: 44, slug: "brass-metal", icon: "Hammer" },
    { id: "wood-cane", name: "Woodcraft & Bamboo", count: 39, slug: "wood-cane", icon: "Boxes" },
    { id: "paintings", name: "Madhubani & Folk Art", count: 61, slug: "paintings", icon: "Palette" },
    { id: "jewellery", name: "Tribal & Silver Filigree", count: 48, slug: "jewellery", icon: "Sparkles" },
  ],
  craftRegions: [
    { name: "Kutch, Gujarat", craft: "Ajrakh Block Print & Rogan Art", slug: "kutch" },
    { name: "Madhubani, Bihar", craft: "Mithila Folk Painting", slug: "madhubani" },
    { name: "Bastar, Chhattisgarh", craft: "Dhokra Lost-Wax Bell Metal", slug: "bastar" },
    { name: "Jaipur, Rajasthan", craft: "Blue Pottery & Hand Block Printing", slug: "jaipur" },
    { name: "Chanderi, Madhya Pradesh", craft: "Handspun Chanderi Silk Weaving", slug: "chanderi" },
    { name: "Varanasi, Uttar Pradesh", craft: "Zari & Banarasi Silk Weaving", slug: "varanasi" },
    { name: "Saharanpur, Uttar Pradesh", craft: "Shisham Wood Carving", slug: "saharanpur" },
    { name: "Pochampally, Telangana", craft: "Ikat Resist Dye Weaving", slug: "pochampally" },
  ],
};
