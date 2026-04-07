import { Phone, ShoppingCart } from "lucide-react";

export default function SiteHeader() {
  return (
    <header className="sm-header py-4 px-6 shadow-green-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src="/assets/generated/supermart-logo-transparent.dim_200x200.png"
            alt="Super Mart Logo"
            className="h-14 w-14 object-contain drop-shadow-md"
          />
          <div>
            <h1 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight leading-none">
              Super Mart
            </h1>
            <p className="text-sm text-white/80 font-sans mt-0.5">
              Your Friendly Neighborhood Store
            </p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 text-white/90">
          <Phone className="h-4 w-4" />
          <span className="font-sans text-sm font-medium">+91 9876543210</span>
        </div>
        <div className="flex md:hidden items-center gap-1 text-white/80">
          <ShoppingCart className="h-6 w-6" />
        </div>
      </div>
    </header>
  );
}
