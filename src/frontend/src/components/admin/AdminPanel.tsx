import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Award, Package, Shield, Tag } from "lucide-react";
import MembershipTab from "./MembershipTab";
import OffersTab from "./OffersTab";
import ProductsTab from "./ProductsTab";

interface AdminPanelProps {
  onBack: () => void;
}

export default function AdminPanel({ onBack }: AdminPanelProps) {
  return (
    <div className="min-h-screen bg-sm-green-50/30">
      <Toaster richColors />
      {/* Admin Header */}
      <div className="sm-header px-6 py-4 shadow-green">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-white">
                Admin Panel
              </h1>
              <p className="text-white/70 text-xs">
                Super Mart — Store Management
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-white/80 hover:text-white hover:bg-white/10 gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Store
          </Button>
        </div>
      </div>

      {/* Admin Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs defaultValue="products">
          <TabsList className="bg-white border border-sm-green-200 h-10 mb-8 shadow-xs">
            <TabsTrigger
              data-ocid="admin.products.tab"
              value="products"
              className="gap-2 data-[state=active]:bg-sm-green-600 data-[state=active]:text-white"
            >
              <Package className="h-4 w-4" />
              Products
            </TabsTrigger>
            <TabsTrigger
              data-ocid="admin.offers.tab"
              value="offers"
              className="gap-2 data-[state=active]:bg-sm-green-600 data-[state=active]:text-white"
            >
              <Tag className="h-4 w-4" />
              Offers
            </TabsTrigger>
            <TabsTrigger
              data-ocid="admin.membership.tab"
              value="membership"
              className="gap-2 data-[state=active]:bg-sm-green-600 data-[state=active]:text-white"
            >
              <Award className="h-4 w-4" />
              Membership
            </TabsTrigger>
          </TabsList>

          <div className="bg-white rounded-2xl border border-sm-green-200 shadow-xs p-6">
            <TabsContent value="products" className="m-0">
              <ProductsTab />
            </TabsContent>
            <TabsContent value="offers" className="m-0">
              <OffersTab />
            </TabsContent>
            <TabsContent value="membership" className="m-0">
              <MembershipTab />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
