"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Package,
  Plus,
  Edit2,
  Trash2,
  Search,
  Sparkles,
  Check,
  X,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { SellerNav } from "@/components/seller/SellerNav";
import { formatPrice } from "@/lib/utils";
import { getProductsByStore, MOCK_CATEGORIES } from "@/lib/db/mock-data";
import { CraftImage } from "@/components/craft/CraftImage";
import { Product } from "@/lib/db/types";

export default function SellerProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // New Product Form State
  const [formData, setFormData] = useState({
    title: "",
    craftTechnique: "Ajrakh Hand-Block Printing",
    categoryId: "cat-textiles",
    description: "",
    material: "100% Desi Organic Cotton",
    dimensions: "2.5 meters",
    weightGrams: 350,
    price: 2500,
    compareAtPrice: 3000,
    stockQuantity: 10,
    leadTimeDays: 3,
    isCustomisable: true,
    imageUrl: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=80",
  });

  useEffect(() => {
    // Load products from store-ajrakhpur
    const storeProds = getProductsByStore("store-ajrakhpur");
    const storedOverrides = localStorage.getItem("hastkala_seller_products");
    if (storedOverrides) {
      setProducts(JSON.parse(storedOverrides));
    } else {
      setProducts(storeProds);
    }
  }, []);

  const saveProducts = (updated: Product[]) => {
    setProducts(updated);
    try {
      localStorage.setItem("hastkala_seller_products", JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const newProduct: Product = {
      id: `prod_${Date.now()}`,
      storeId: "store-ajrakhpur",
      categoryId: formData.categoryId,
      title: formData.title,
      slug: formData.title.toLowerCase().replace(/[^\w ]+/g, "").replace(/ +/g, "-"),
      description: formData.description,
      craftTechnique: formData.craftTechnique,
      material: formData.material,
      dimensions: formData.dimensions,
      weightGrams: Number(formData.weightGrams),
      originRegion: "Ajrakhpur, Kutch",
      price: Number(formData.price),
      compareAtPrice: Number(formData.compareAtPrice),
      isCustomisable: formData.isCustomisable,
      leadTimeDays: Number(formData.leadTimeDays),
      status: "published",
      rating: 5.0,
      reviewCount: 0,
      images: [formData.imageUrl],
      stockQuantity: Number(formData.stockQuantity),
      store: {
        id: "store-ajrakhpur",
        sellerId: "seller-ismail",
        storeName: "Ajrakhpur Heritage",
        slug: "ajrakhpur-heritage",
        tagline: "16-step natural indigo block printing",
        brandStory: "",
        logoUrl: "",
        bannerUrl: "",
        city: "Ajrakhpur",
        state: "Gujarat",
        craftTradition: "Ajrakh Resist Block Print",
        rating: 4.95,
        totalReviews: 128,
        isFeatured: true,
      },
    };

    saveProducts([newProduct, ...products]);
    setIsAddModalOpen(false);
    setFormData({
      title: "",
      craftTechnique: "Ajrakh Hand-Block Printing",
      categoryId: "cat-textiles",
      description: "",
      material: "100% Desi Organic Cotton",
      dimensions: "2.5 meters",
      weightGrams: 350,
      price: 2500,
      compareAtPrice: 3000,
      stockQuantity: 10,
      leadTimeDays: 3,
      isCustomisable: true,
      imageUrl: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=80",
    });
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm("Are you sure you want to unlist this handcrafted piece?")) {
      saveProducts(products.filter((p) => p.id !== id));
    }
  };

  const filtered = products.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.craftTechnique.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div className="border-b border-[#E3D8C6] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#B9613F]">
            Catalog & Inventory
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#4A3728]">
            Handcrafted Listings Management
          </h1>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#B9613F] text-white rounded-craft text-xs font-semibold hover:bg-[#A35334] transition-colors shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Handcrafted Piece</span>
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        <SellerNav />

        <div className="flex-1 space-y-6 w-full">
          {/* Search bar */}
          <div className="flex items-center justify-between gap-4 bg-[#FBF8F2] p-4 rounded-craft border border-[#E3D8C6]">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search your listings..."
                className="w-full pl-9 pr-3 py-2 bg-white border border-[#E3D8C6] rounded-craft text-xs text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
              />
              <Search className="w-3.5 h-3.5 text-[#7A6A5A] absolute left-3 top-2.5" />
            </div>
            <span className="text-xs text-[#7A6A5A]">
              Total Active: <strong className="text-[#4A3728]">{products.length}</strong>
            </span>
          </div>

          {/* Listings Table */}
          <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-[#ECE3D2]/50 border-b border-[#E3D8C6] text-[#7A6A5A] uppercase text-[10px] tracking-wider">
                    <th className="py-3 px-4">Artifact</th>
                    <th className="py-3 px-4">Technique</th>
                    <th className="py-3 px-4">Retail Price</th>
                    <th className="py-3 px-4">Artisan Split (90%)</th>
                    <th className="py-3 px-4">Stock</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3D8C6]">
                  {filtered.map((product) => {
                    const sellerShare = Math.round(product.price * 0.9);
                    return (
                      <tr key={product.id} className="hover:bg-white/60 transition-colors">
                        <td className="py-3.5 px-4 flex items-center gap-3">
                          <img
                            src={product.images[0]}
                            alt={product.title}
                            className="w-12 h-12 rounded-craft-sm object-cover border border-[#E3D8C6] shrink-0 bg-[#ECE3D2]"
                          />
                          <div>
                            <p className="font-serif font-semibold text-[#4A3728] line-clamp-1">
                              {product.title}
                            </p>
                            <span className="text-[10px] text-[#7A6A5A]">{product.dimensions}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-[#7A6A5A]">{product.craftTechnique}</td>
                        <td className="py-3.5 px-4 font-bold text-[#4A3728]">
                          {formatPrice(product.price)}
                        </td>
                        <td className="py-3.5 px-4 font-semibold text-[#7C8B6F]">
                          {formatPrice(sellerShare)}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2 py-0.5 rounded bg-white border border-[#E3D8C6] font-mono text-[#4A3728]">
                            {product.stockQuantity}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2 py-0.5 rounded-full bg-[#7C8B6F]/20 text-[#627056] font-semibold text-[10px] uppercase">
                            {product.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right space-x-2">
                          <Link
                            href={`/product/${product.slug}`}
                            target="_blank"
                            className="p-1.5 text-[#7A6A5A] hover:text-[#B9613F] inline-block"
                            title="View in Store"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-1.5 text-[#7A6A5A] hover:text-red-600 inline-block"
                            title="Unlist"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* ADD NEW PRODUCT MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-[#FBF8F2] border border-[#E3D8C6] rounded-craft max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-craft-modal my-8">
            <div className="flex items-center justify-between border-b border-[#E3D8C6] pb-3">
              <div className="space-y-0.5">
                <span className="text-[10px] uppercase tracking-widest text-[#B9613F] font-bold">
                  New Handcrafted Piece
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#4A3728]">
                  Publish Handcrafted Creation
                </h3>
              </div>
              <button onClick={() => setIsAddModalOpen(false)}>
                <X className="w-5 h-5 text-[#4A3728]" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="font-semibold block mb-1 text-[#4A3728]">Product Title</label>
                  <input
                    required
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Indigo Dabu Handloom Bedspread (King Size)"
                    className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-1 text-[#4A3728]">Craft Technique</label>
                  <input
                    required
                    type="text"
                    value={formData.craftTechnique}
                    onChange={(e) => setFormData({ ...formData, craftTechnique: e.target.value })}
                    className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-1 text-[#4A3728]">Discipline / Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                  >
                    <option value="cat-textiles">Handloom & Textiles</option>
                    <option value="cat-pottery">Terracotta & Clayware</option>
                    <option value="cat-brass">Dhokra & Brass Craft</option>
                    <option value="cat-wood">Woodcraft & Bamboo</option>
                    <option value="cat-paintings">Madhubani & Folk Art</option>
                    <option value="cat-jewellery">Tribal & Silver Filigree</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="font-semibold block mb-1 text-[#4A3728]">The Maker&apos;s Description</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe how this piece is made, the natural dyes used, and its historical technique..."
                    className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-1 text-[#4A3728]">Material</label>
                  <input
                    required
                    type="text"
                    value={formData.material}
                    onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                    className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-1 text-[#4A3728]">Dimensions</label>
                  <input
                    required
                    type="text"
                    value={formData.dimensions}
                    onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                    placeholder="e.g. 108 x 108 inches"
                    className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-1 text-[#4A3728]">Retail Price (₹)</label>
                  <input
                    required
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                  />
                  <span className="text-[10px] text-[#7C8B6F] mt-1 block">
                    You will receive: {formatPrice(formData.price * 0.9)} (90%)
                  </span>
                </div>

                <div>
                  <label className="font-semibold block mb-1 text-[#4A3728]">Inventory Stock Quantity</label>
                  <input
                    required
                    type="number"
                    value={formData.stockQuantity}
                    onChange={(e) => setFormData({ ...formData, stockQuantity: Number(e.target.value) })}
                    className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="font-semibold block mb-1 text-[#4A3728]">Image URL</label>
                  <input
                    required
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    className="w-full p-2.5 bg-white border border-[#E3D8C6] rounded-craft text-[#4A3728] focus:outline-none focus:border-[#B9613F]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="flex items-center gap-2 text-[#4A3728] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isCustomisable}
                      onChange={(e) => setFormData({ ...formData, isCustomisable: e.target.checked })}
                      className="accent-[#B9613F]"
                    />
                    <span>Accept bespoke size & motif customisation requests</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-[#E3D8C6]">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-[#E3D8C6] rounded-craft text-[#4A3728] hover:bg-[#F6F0E6]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#B9613F] text-white rounded-craft font-semibold hover:bg-[#A35334]"
                >
                  Publish Piece
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
