import { Card, CardContent } from "@/components/ui/card";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <p className="text-sm-green-500 text-sm font-medium tracking-widest uppercase mb-1">
            Get In Touch
          </p>
          <h2 className="font-display text-3xl font-bold text-sm-green-800">
            Contact Us
          </h2>
          <p className="text-sm-green-600/70 mt-2 text-sm">
            We're here to help. Visit us in store or reach out anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: <Phone className="h-6 w-6" />,
              title: "Call Us",
              lines: ["+91 9876543210", "Mon–Sat: 8 AM – 9 PM"],
              color: "text-sm-green-600",
              bg: "bg-sm-green-100",
            },
            {
              icon: <Mail className="h-6 w-6" />,
              title: "Email Us",
              lines: ["hello@supermart.store", "We reply within 24 hrs"],
              color: "text-sm-green-600",
              bg: "bg-sm-green-100",
            },
            {
              icon: <MapPin className="h-6 w-6" />,
              title: "Visit Us",
              lines: ["123 Market Street", "Fresh Valley, City – 400001"],
              color: "text-sm-green-600",
              bg: "bg-sm-green-100",
            },
            {
              icon: <Clock className="h-6 w-6" />,
              title: "Store Hours",
              lines: ["Mon–Sat: 8 AM – 9 PM", "Sunday: 9 AM – 7 PM"],
              color: "text-sm-green-600",
              bg: "bg-sm-green-100",
            },
          ].map((item) => (
            <Card
              key={item.title}
              className="border-sm-green-200 bg-white hover:shadow-green transition-shadow"
            >
              <CardContent className="p-6">
                <div
                  className={`w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mb-4`}
                >
                  {item.icon}
                </div>
                <h3 className="font-display font-semibold text-sm-green-800 mb-2">
                  {item.title}
                </h3>
                {item.lines.map((line, lineIdx) => (
                  <p
                    key={line}
                    className={`text-sm ${lineIdx === 0 ? "font-medium text-sm-green-700" : "text-sm-green-500"} leading-relaxed`}
                  >
                    {line}
                  </p>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
