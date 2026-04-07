import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2, LogIn, LogOut, Menu, Shield, X } from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../../hooks/useInternetIdentity";
import { useIsCallerAdmin } from "../../hooks/useQueries";

interface SiteNavProps {
  onNavigate: (section: string) => void;
  currentSection: string;
  onAdminClick: () => void;
}

const navLinks = [
  { id: "home", label: "Home" },
  { id: "products", label: "Products" },
  { id: "offers", label: "Offers" },
  { id: "membership", label: "Membership" },
  { id: "contact", label: "Contact" },
];

export default function SiteNav({
  onNavigate,
  currentSection,
  onAdminClick,
}: SiteNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: isAdmin } = useIsCallerAdmin();

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
    } else {
      try {
        await login();
      } catch (error: unknown) {
        if (
          error instanceof Error &&
          error.message === "User is already authenticated"
        ) {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <nav className="sm-nav sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-12">
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                data-ocid={`nav.${link.id}.link`}
                onClick={() => handleNavClick(link.id)}
                className={`px-4 py-2 text-sm font-medium rounded-sm transition-colors ${
                  currentSection === link.id
                    ? "text-white bg-white/15"
                    : "text-white/75 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </button>
            ))}
            {isAdmin && (
              <button
                type="button"
                data-ocid="nav.admin.link"
                onClick={() => {
                  onAdminClick();
                  setMobileOpen(false);
                }}
                className="px-4 py-2 text-sm font-medium text-emerald-300 hover:text-white hover:bg-white/10 rounded-sm transition-colors flex items-center gap-1.5"
              >
                <Shield className="h-3.5 w-3.5" />
                Admin
              </button>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden text-white/80 hover:text-white p-1"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

          {/* Auth Button */}
          <Button
            size="sm"
            variant="ghost"
            onClick={handleAuth}
            disabled={isLoggingIn}
            className="text-white/80 hover:text-white hover:bg-white/10 text-xs h-8 gap-1.5"
          >
            {isLoggingIn ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : isAuthenticated ? (
              <LogOut className="h-3.5 w-3.5" />
            ) : (
              <LogIn className="h-3.5 w-3.5" />
            )}
            {isLoggingIn
              ? "Logging in..."
              : isAuthenticated
                ? "Logout"
                : "Login"}
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden pb-3 border-t border-white/10 pt-2 space-y-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                data-ocid={`nav.${link.id}.link`}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-4 py-2 text-sm font-medium rounded-sm transition-colors ${
                  currentSection === link.id
                    ? "text-white bg-white/15"
                    : "text-white/75 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </button>
            ))}
            {isAdmin && (
              <button
                type="button"
                data-ocid="nav.admin.link"
                onClick={() => {
                  onAdminClick();
                  setMobileOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-sm font-medium text-emerald-300 hover:text-white hover:bg-white/10 rounded-sm transition-colors flex items-center gap-1.5"
              >
                <Shield className="h-3.5 w-3.5" />
                Admin Panel
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
