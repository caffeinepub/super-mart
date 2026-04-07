import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { PackageX, ShoppingBasket } from "lucide-react";
import { useState } from "react";
import type { Product } from "../../backend.d";
import { useGetAllProducts } from "../../hooks/useQueries";

const FALLBACK_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Organic Tomatoes",
    category: "Vegetables",
    price: 45,
    description:
      "Vine-ripened organic tomatoes, perfect for salads and cooking",
    inStock: true,
  },
  {
    id: "p2",
    name: "Basmati Rice (5kg)",
    category: "Grains",
    price: 320,
    description: "Premium aged basmati rice with long grains and rich aroma",
    inStock: true,
  },
  {
    id: "p3",
    name: "Fresh Spinach",
    category: "Vegetables",
    price: 30,
    description: "Crisp, fresh baby spinach leaves, pesticide-free",
    inStock: true,
  },
  {
    id: "p4",
    name: "Whole Wheat Bread",
    category: "Bakery",
    price: 55,
    description: "Freshly baked whole wheat bread, sliced and packed",
    inStock: true,
  },
  {
    id: "p5",
    name: "Masala Chips (Pack of 3)",
    category: "Snacks",
    price: 90,
    description: "Crunchy masala flavored potato chips combo pack",
    inStock: true,
  },
  {
    id: "p6",
    name: "Full Cream Milk (1L)",
    category: "Dairy",
    price: 65,
    description: "Fresh full cream milk, pasteurized and homogenized",
    inStock: false,
  },
  {
    id: "p7",
    name: "Alphonso Mangoes",
    category: "Fruits",
    price: 180,
    description: "Sweet Alphonso mangoes from Ratnagiri, seasonal special",
    inStock: true,
  },
  {
    id: "p8",
    name: "Greek Yogurt",
    category: "Dairy",
    price: 85,
    description: "Thick and creamy Greek yogurt, high in protein",
    inStock: true,
  },
  {
    id: "p9",
    name: "Mixed Nuts (200g)",
    category: "Snacks",
    price: 220,
    description: "Premium mix of cashews, almonds, walnuts, and pistachios",
    inStock: true,
  },
];

function ProductCard({ product }: { product: Product }) {
  const categoryColors: Record<string, string> = {
    Vegetables: "bg-green-100 text-green-800",
    Fruits: "bg-orange-100 text-orange-800",
    Dairy: "bg-blue-100 text-blue-800",
    Grains: "bg-yellow-100 text-yellow-800",
    Snacks: "bg-purple-100 text-purple-800",
    Bakery: "bg-amber-100 text-amber-800",
  };

  return (
    <Card className="product-card border-sm-green-200 bg-white h-full">
      <CardHeader className="pb-2 pt-5 px-5">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="font-display text-base font-semibold text-sm-green-800 leading-snug">
            {product.name}
          </CardTitle>
          <Badge
            className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${categoryColors[product.category] ?? "bg-gray-100 text-gray-800"}`}
            variant="secondary"
          >
            {product.category}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="px-5 pb-5">
        <p className="text-sm text-sm-green-600/80 leading-relaxed mb-3 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-display text-lg font-bold text-sm-green-700">
            ₹{product.price.toFixed(2)}
          </span>
          <Badge
            variant={product.inStock ? "default" : "secondary"}
            className={
              product.inStock
                ? "bg-sm-green-600 text-white text-xs"
                : "bg-red-100 text-red-700 text-xs"
            }
          >
            {product.inStock ? "In Stock" : "Out of Stock"}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ProductsSection() {
  const [categoryFilter, setCategoryFilter] = useState("all");
  const { data: products, isLoading } = useGetAllProducts();

  const displayProducts =
    products && products.length > 0 ? products : FALLBACK_PRODUCTS;

  const categories = [
    "all",
    ...Array.from(new Set(displayProducts.map((p) => p.category))).sort(),
  ];

  const filtered =
    categoryFilter === "all"
      ? displayProducts
      : displayProducts.filter((p) => p.category === categoryFilter);

  return (
    <section id="products" className="py-16 px-6 bg-sm-green-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm-green-500 text-sm font-medium tracking-widest uppercase mb-1">
              Our Selection
            </p>
            <h2 className="font-display text-3xl font-bold text-sm-green-800">
              Fresh Products
            </h2>
          </div>
          <div className="w-full md:w-48">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger
                data-ocid="products.filter.select"
                className="border-sm-green-300 bg-white"
              >
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat === "all" ? "All Categories" : cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {isLoading ? (
          <div
            data-ocid="products.loading_state"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {Array.from({ length: 8 }, (_, i) => i).map((i) => (
              <Card key={i} className="border-sm-green-200">
                <CardContent className="p-5 space-y-3">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <div className="flex justify-between">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-5 w-20" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            data-ocid="products.empty_state"
            className="flex flex-col items-center justify-center py-20 text-sm-green-400"
          >
            <PackageX className="h-14 w-14 mb-4 opacity-50" />
            <p className="font-display text-lg font-medium text-sm-green-600">
              No products found
            </p>
            <p className="text-sm mt-1">Try a different category filter</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
