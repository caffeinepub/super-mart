import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PackageCheck, Percent, Sparkles, Tag } from "lucide-react";
import type { Offer } from "../../backend.d";
import { useGetActiveOffers } from "../../hooks/useQueries";

const FALLBACK_OFFERS: Offer[] = [
  {
    id: "o1",
    title: "Buy 1 Get 1 on Snacks",
    description:
      "Grab any snack item and get a second one absolutely free! Valid on all branded chips, biscuits, and namkeen packs. Limited time offer.",
    active: true,
  },
  {
    id: "o2",
    title: "10% Discount on Vegetables",
    description:
      "Save 10% on all fresh vegetables this week. Stock up on tomatoes, potatoes, onions, greens, and more. No minimum order required.",
    active: true,
  },
  {
    id: "o3",
    title: "Weekend Bakery Special",
    description:
      "20% off on all freshly baked goods every Saturday and Sunday. Breads, cakes, pastries — fresh from our in-store bakery.",
    active: true,
  },
];

const offerIcons = [
  <PackageCheck className="h-6 w-6" key="1" />,
  <Percent className="h-6 w-6" key="2" />,
  <Sparkles className="h-6 w-6" key="3" />,
  <Tag className="h-6 w-6" key="4" />,
];

function OfferCard({ offer, index }: { offer: Offer; index: number }) {
  return (
    <Card className="overflow-hidden border-0 shadow-green group">
      <div className="offer-card p-6 h-full">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center text-white shrink-0 group-hover:bg-white/25 transition-colors">
            {offerIcons[index % offerIcons.length]}
          </div>
          <div>
            <Badge className="bg-white/20 text-white border-0 text-xs mb-2 font-medium">
              Active Offer
            </Badge>
            <h3 className="font-display text-lg font-bold text-white mb-2 leading-tight">
              {offer.title}
            </h3>
            <p className="text-white/80 text-sm leading-relaxed">
              {offer.description}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}

export default function OffersSection() {
  const { data: offers, isLoading } = useGetActiveOffers();

  const displayOffers = offers && offers.length > 0 ? offers : FALLBACK_OFFERS;

  return (
    <section id="offers" className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <p className="text-sm-green-500 text-sm font-medium tracking-widest uppercase mb-1">
            Save More
          </p>
          <h2 className="font-display text-3xl font-bold text-sm-green-800">
            Today's Offers
          </h2>
          <p className="text-sm-green-600/70 mt-2 text-sm">
            Exclusive deals and discounts — updated weekly just for you.
          </p>
        </div>

        {isLoading ? (
          <div
            data-ocid="offers.loading_state"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {Array.from({ length: 3 }, (_, i) => i).map((i) => (
              <Card key={i} className="border-sm-green-200">
                <CardContent className="p-6 space-y-3">
                  <Skeleton className="h-12 w-12 rounded-xl" />
                  <Skeleton className="h-5 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/5" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : displayOffers.length === 0 ? (
          <div
            data-ocid="offers.empty_state"
            className="flex flex-col items-center justify-center py-20 text-sm-green-400"
          >
            <Tag className="h-14 w-14 mb-4 opacity-50" />
            <p className="font-display text-lg font-medium text-sm-green-600">
              No active offers right now
            </p>
            <p className="text-sm mt-1">Check back soon for exciting deals!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayOffers.map((offer, i) => (
              <OfferCard key={offer.id} offer={offer} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
