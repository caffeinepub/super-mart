import { Heart, Mail, MapPin, Phone } from "lucide-react";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="sm-footer text-white/80">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img
                src="/assets/generated/supermart-logo-transparent.dim_200x200.png"
                alt="Super Mart"
                className="h-10 w-10 object-contain"
              />
              <span className="font-display text-xl font-bold text-white">
                Super Mart
              </span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Your friendly neighborhood grocery store, bringing fresh produce
              and quality products to your doorstep.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-white mb-3">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {["Home", "Products", "Offers", "Membership", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-white/60 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-white mb-3">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-white/60">
                <Phone className="h-4 w-4 text-sm-green-300 shrink-0" />
                <span>+91 9876543210</span>
              </li>
              <li className="flex items-center gap-2 text-white/60">
                <Mail className="h-4 w-4 text-sm-green-300 shrink-0" />
                <span>hello@supermart.store</span>
              </li>
              <li className="flex items-start gap-2 text-white/60">
                <MapPin className="h-4 w-4 text-sm-green-300 shrink-0 mt-0.5" />
                <span>123 Market Street, Fresh Valley, City – 400001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-white/50">
          <p>© {year} Super Mart. All rights reserved. | Contact: 9876543210</p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:text-white/70 transition-colors"
          >
            Built with{" "}
            <Heart className="h-3.5 w-3.5 text-red-400 fill-red-400" /> using
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
