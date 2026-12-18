"use client";

import { useEffect, useMemo, useState } from "react";
import { useProductStore } from "@/store/useProductstore";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Heart, ShoppingCart, Eye, Tag } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Product } from "@/types/product";
import { Skeleton } from "@/components/ui/skeleton";
import { STORE_CATEGORIES } from "@/constants/categories";

export default function Allproducts({
  products,
  initialCategory,
  initialDealsOnly = false,
}: {
  products: Product[];
  initialCategory?: string;
  initialDealsOnly?: boolean;
}) {
  const router = useRouter();
  const { setProducts, loading } = useProductStore();

  const [hovered, setHovered] = useState<string | null>(null);
  const [favorites, setFavorites] = useState(new Set<string>());
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory || "All"
  );
  const [dealsOnly, setDealsOnly] = useState<boolean>(initialDealsOnly);

  useEffect(() => {
    setSelectedCategory(initialCategory || "All");
  }, [initialCategory]);

  useEffect(() => {
    setDealsOnly(initialDealsOnly);
  }, [initialDealsOnly]);

  useEffect(() => {
    if (products) {
      setProducts(products);
    }
  }, [products, setProducts]);

  const categories = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = ["All"];

    const addCategory = (cat?: string) => {
      const trimmed = cat?.trim();
      if (!trimmed) return;
      const lower = trimmed.toLowerCase();
      if (lower === "all" || seen.has(lower)) return;
      seen.add(lower);
      list.push(trimmed);
    };

    STORE_CATEGORIES.forEach(addCategory);
    products.forEach((p) => addCategory(p.category));

    return list;
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory =
        !selectedCategory ||
        selectedCategory.toLowerCase() === "all" ||
        p.category?.trim().toLowerCase() ===
          selectedCategory.trim().toLowerCase();

      const hasDeal =
        (typeof p.discountPrice === "number" && p.discountPrice < p.price) ||
        Boolean(p.discount?.trim());

      return matchesCategory && (!dealsOnly || hasDeal);
    });
  }, [products, selectedCategory, dealsOnly]);

  const syncUrlParams = (category: string, deals: boolean) => {
    const params = new URLSearchParams();
    if (category && category !== "All") {
      params.set("category", category);
    }
    if (deals) {
      params.set("deals", "true");
    }
    const query = params.toString();
    router.replace(query ? `/allproducts?${query}` : "/allproducts", {
      scroll: false,
    });
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    syncUrlParams(category, dealsOnly);
  };

  const handleDealsToggle = () => {
    const next = !dealsOnly;
    setDealsOnly(next);
    syncUrlParams(selectedCategory, next);
  };

  const resetFilters = () => {
    setSelectedCategory("All");
    setDealsOnly(false);
    router.replace("/allproducts", { scroll: false });
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const updated = new Set(prev);
      if (updated.has(id)) {
        updated.delete(id);
      } else {
        updated.add(id);
      }
      return updated;
    });
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <section className="py-10 container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-6 dark:text-white">
            Loading Products...
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="bg-white dark:bg-black/40 rounded-lg overflow-hidden border border-black/10 animate-pulse"
              >
                {/* Image placeholder */}
                <Skeleton className="h-48 w-full" />

                <div className="p-3 space-y-2">
                  <Skeleton className="w-16 h-3" />
                  <Skeleton className="w-32 h-4" />
                  <Skeleton className="w-20 h-4" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="py-10 container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h2 className="text-2xl font-bold dark:text-white">
            {dealsOnly
              ? selectedCategory === "All"
                ? "Deals & Offers"
                : `${selectedCategory} Deals`
              : selectedCategory === "All"
                ? "All Products"
                : `${selectedCategory} Collection`}
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "product" : "products"}
          </p>
        </div>

        {/* Category & Deals Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((category) => {
            const isActive =
              selectedCategory.trim().toLowerCase() === category.toLowerCase();
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategorySelect(category)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors cursor-pointer ${
                  isActive
                    ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                    : "bg-transparent text-neutral-700 border-black/15 hover:border-black/40 dark:text-neutral-300 dark:border-white/15 dark:hover:border-white/40"
                }`}
              >
                {category}
              </button>
            );
          })}

          {/* <button
            type="button"
            onClick={handleDealsToggle}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium border transition-colors cursor-pointer ${
              dealsOnly
                ? "bg-amber-400 text-black border-amber-400"
                : "bg-transparent text-amber-600 border-amber-400/50 hover:border-amber-400 dark:text-amber-300"
            }`}
          >
            <Tag className="w-3.5 h-3.5" />
            Deals
          </button> */}
        </div>

        {/* MATCHING LANDING PAGE GRID */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center space-y-4">
            <p className="text-neutral-500 dark:text-neutral-400">
              {dealsOnly
                ? "No discounted deals available in this selection right now."
                : `No products found in "${selectedCategory}" yet.`}
            </p>
            <Button variant="outline" onClick={resetFilters}>
              View All Products
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((p) => (
            <div key={p._id} data-aos="fade-up">
              <Link href={`/product/${p._id}`}>
                <Card
                  className="
                    group cursor-pointer overflow-hidden rounded-none
                    bg-white dark:bg-black/40 border border-black/10
                    backdrop-blur-xl shadow-[0_0_15px_rgba(0,0,0,0.05)]
                    dark:shadow-[0_0_20px_rgba(255,255,255,0.03)]
                    transition-all duration-300 hover:scale-[1.03]
                  "
                  onMouseEnter={() => setHovered(p._id)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <CardContent className="p-3">
                    {/* IMAGE LIKE LANDING PAGE */}
                    <div className="relative overflow-hidden bg-black aspect-[3/4]">
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-full h-full object-cover transition duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                      />

                      {/* Overlay Buttons */}
                      <div
                        className={`
                          absolute inset-0 flex items-center justify-center gap-2
                          bg-black/60 backdrop-blur-sm transition-all duration-300
                          ${hovered === p._id ? "opacity-100" : "opacity-0"}
                        `}
                      >
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-white/40 text-white bg-white/10 hover:bg-white/20"
                        >
                          <Eye className="w-4 h-4 mr-1" /> View
                        </Button>

                        <Button
                          size="sm"
                          className="bg-white text-black hover:bg-gray-200"
                        >
                          <ShoppingCart className="w-4 h-4 mr-1" /> Cart
                        </Button>
                      </div>

                      {/* Badge */}
                      {p.badge && (
                        <div className="absolute top-3 left-3 px-2 py-1 text-[10px] bg-white text-black rounded-full">
                          {p.badge}
                        </div>
                      )}

                      {/* Discount */}
                      {p.discount && (
                        <div className="absolute top-3 right-3 px-2 py-1 text-[10px] bg-white text-black rounded-full">
                          {p.discount}
                        </div>
                      )}

                      {/* Favorite */}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          toggleFavorite(p._id);
                        }}
                        className="absolute bottom-3 right-3 p-2 rounded-full bg-white/20 backdrop-blur-md border border-white/20 hover:bg-white/30"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            favorites.has(p._id)
                              ? "text-red-500 fill-red-500"
                              : "text-white"
                          }`}
                        />
                      </button>
                    </div>

                    {/* TEXT */}
                    <div className="mt-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[11px] bg-black/5 dark:bg-white/10 px-2 py-1 rounded-full">
                          {p.category}
                        </span>

                        <div className="flex items-center gap-1 text-xs">
                          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                          {p.ratings?.average || 0}
                        </div>
                      </div>

                      <h3 className="text-sm sm:text-base font-semibold dark:text-white">
                        {p.name}
                      </h3>

                      <div className="flex justify-between items-center mt-1">
                        <span className="text-lg font-bold">
                          ₹{p.discountPrice}
                        </span>
                        {p.price !== p.discountPrice && (
                          <span className="text-xs line-through text-gray-400">
                            ₹{p.price}
                          </span>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
