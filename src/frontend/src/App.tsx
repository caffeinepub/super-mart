import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import AdminPanel from "./components/admin/AdminPanel";
import ContactSection from "./components/sections/ContactSection";
import HomeSection from "./components/sections/HomeSection";
import MembershipSection from "./components/sections/MembershipSection";
import OffersSection from "./components/sections/OffersSection";
import ProductsSection from "./components/sections/ProductsSection";
import SiteFooter from "./components/shared/SiteFooter";
import SiteHeader from "./components/shared/SiteHeader";
import SiteNav from "./components/shared/SiteNav";
import { useIsCallerAdmin } from "./hooks/useQueries";

export default function App() {
  const [currentSection, setCurrentSection] = useState("home");
  const [showAdmin, setShowAdmin] = useState(false);
  const { data: isAdmin } = useIsCallerAdmin();

  const handleNavigate = (section: string) => {
    setCurrentSection(section);
    setShowAdmin(false);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleAdminClick = () => {
    if (isAdmin) {
      setShowAdmin(true);
    }
  };

  if (showAdmin && isAdmin) {
    return <AdminPanel onBack={() => setShowAdmin(false)} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Toaster richColors />
      <SiteHeader />
      <SiteNav
        onNavigate={handleNavigate}
        currentSection={currentSection}
        onAdminClick={handleAdminClick}
      />
      <main className="flex-1">
        <HomeSection />
        <ProductsSection />
        <OffersSection />
        <MembershipSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
