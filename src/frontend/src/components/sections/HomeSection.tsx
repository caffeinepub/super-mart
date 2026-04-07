import { Card, CardContent } from "@/components/ui/card";
import { Leaf, ShoppingBag, Star, Truck } from "lucide-react";

export default function HomeSection() {
  return (
    <section id="home" className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <div className="relative rounded-2xl overflow-hidden mb-12 shadow-green-lg">
          <img
            src="/assets/generated/supermart-hero.dim_1200x500.jpg"
            alt="Fresh groceries at Super Mart"
            className="w-full h-72 md:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sm-green-900/80 via-sm-green-800/50 to-transparent flex items-center">
            <div className="px-10 md:px-16 max-w-lg">
              <p className="text-sm-green-200 text-sm font-medium tracking-widest uppercase mb-3 animate-fade-in-up">
                Welcome to Super Mart
              </p>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-4 animate-fade-in-up animate-delay-100">
                Fresh & Quality Groceries
              </h2>
              <p className="text-white/80 text-base leading-relaxed animate-fade-in-up animate-delay-200">
                Discover the freshest produce, daily essentials, and exclusive
                offers — all in one place, right in your neighborhood.
              </p>
              <div className="mt-6 flex gap-3 animate-fade-in-up animate-delay-300">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 bg-white text-sm-green-700 font-semibold px-5 py-2.5 rounded-lg hover:bg-sm-green-50 transition-colors text-sm"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Shop Now
                </a>
                <a
                  href="#offers"
                  className="inline-flex items-center gap-2 bg-white/15 text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-white/25 transition-colors text-sm border border-white/20"
                >
                  View Offers
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              icon: <Leaf className="h-6 w-6" />,
              title: "100% Fresh",
              desc: "Farm-fresh produce delivered daily to our store",
            },
            {
              icon: <ShoppingBag className="h-6 w-6" />,
              title: "Wide Selection",
              desc: "Over 5,000+ products across all categories",
            },
            {
              icon: <Star className="h-6 w-6" />,
              title: "Best Prices",
              desc: "Competitive prices with regular discounts and offers",
            },
            {
              icon: <Truck className="h-6 w-6" />,
              title: "Quick Service",
              desc: "Fast checkout and same-day home delivery available",
            },
          ].map((feat) => (
            <Card
              key={feat.title}
              className="border-sm-green-200 bg-white shadow-xs hover:shadow-green transition-shadow"
            >
              <CardContent className="p-5">
                <div className="w-11 h-11 rounded-xl bg-sm-green-100 flex items-center justify-center text-sm-green-600 mb-3">
                  {feat.icon}
                </div>
                <h3 className="font-display font-semibold text-sm-green-800 mb-1">
                  {feat.title}
                </h3>
                <p className="text-sm text-sm-green-600/80 leading-relaxed">
                  {feat.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
