import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Award, Gift, Star, Users, Zap } from "lucide-react";
import type { MembershipContent } from "../../backend.d";
import { useGetAllMembershipContents } from "../../hooks/useQueries";

const FALLBACK_MEMBERSHIP: MembershipContent[] = [
  {
    id: "m1",
    title: "Earn Points on Every Purchase",
    description:
      "Collect 1 reward point for every ₹10 spent. Points accumulate automatically and can be redeemed on your next visit for instant discounts.",
  },
  {
    id: "m2",
    title: "Exclusive Member Discounts",
    description:
      "Enjoy special pricing available only to registered members — up to 15% extra off on featured products and seasonal sales every month.",
  },
  {
    id: "m3",
    title: "Birthday Bonus",
    description:
      "Receive a special 20% birthday discount valid for 3 days around your birthday. Our gift to you for being a loyal Super Mart member!",
  },
  {
    id: "m4",
    title: "Priority Checkout",
    description:
      "Skip the queue with dedicated express billing counters for members on weekends and peak hours. Your time is valuable to us.",
  },
];

const benefitIcons = [Award, Star, Gift, Zap, Users];

const tierColors = [
  "from-sm-green-600 to-sm-green-700",
  "from-sm-green-500 to-sm-green-600",
  "from-sm-green-700 to-sm-green-800",
  "from-sm-green-400 to-sm-green-500",
];

function BenefitCard({
  item,
  index,
}: { item: MembershipContent; index: number }) {
  const Icon = benefitIcons[index % benefitIcons.length];
  return (
    <Card className="overflow-hidden border-sm-green-200 shadow-xs hover:shadow-green transition-shadow group">
      <CardContent className="p-0">
        <div
          className={`h-1.5 bg-gradient-to-r ${tierColors[index % tierColors.length]}`}
        />
        <div className="p-6">
          <div
            className={`w-11 h-11 rounded-xl bg-gradient-to-br ${tierColors[index % tierColors.length]} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}
          >
            <Icon className="h-5 w-5" />
          </div>
          <h3 className="font-display text-base font-semibold text-sm-green-800 mb-2 leading-snug">
            {item.title}
          </h3>
          <p className="text-sm text-sm-green-600/80 leading-relaxed">
            {item.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export default function MembershipSection() {
  const { data: contents, isLoading } = useGetAllMembershipContents();

  const displayContents =
    contents && contents.length > 0 ? contents : FALLBACK_MEMBERSHIP;

  return (
    <section id="membership" className="py-16 px-6 bg-sm-green-50/50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm-green-500 text-sm font-medium tracking-widest uppercase mb-1">
              Join Us
            </p>
            <h2 className="font-display text-3xl font-bold text-sm-green-800">
              Membership Benefits
            </h2>
            <p className="text-sm-green-600/70 mt-2 text-sm max-w-md">
              Become a Super Mart member and unlock exclusive rewards,
              discounts, and perks every time you shop.
            </p>
          </div>
          <div className="bg-gradient-to-br from-sm-green-600 to-sm-green-700 text-white rounded-2xl p-5 md:w-64 shadow-green">
            <p className="font-display font-bold text-xl mb-1">
              Join Today — Free!
            </p>
            <p className="text-white/80 text-sm">
              Show your ID at the counter to sign up for the loyalty program
            </p>
            <div className="mt-3 flex items-center gap-2 text-sm font-medium text-white/90">
              <Users className="h-4 w-4" />
              <span>12,400+ happy members</span>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div
            data-ocid="membership.loading_state"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {Array.from({ length: 4 }, (_, i) => i).map((i) => (
              <Card key={i} className="border-sm-green-200">
                <CardContent className="p-6 space-y-3">
                  <Skeleton className="h-11 w-11 rounded-xl" />
                  <Skeleton className="h-5 w-4/5" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : displayContents.length === 0 ? (
          <div
            data-ocid="membership.empty_state"
            className="flex flex-col items-center justify-center py-20 text-sm-green-400"
          >
            <Award className="h-14 w-14 mb-4 opacity-50" />
            <p className="font-display text-lg font-medium text-sm-green-600">
              No membership content yet
            </p>
            <p className="text-sm mt-1">
              Check back soon for exciting benefits!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {displayContents.map((item, i) => (
              <BenefitCard key={item.id} item={item} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
