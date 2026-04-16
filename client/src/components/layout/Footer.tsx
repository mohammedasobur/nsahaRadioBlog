import { ArrowUp, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/nsaha-radio-logo.jpeg";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="N'Saha Radio" className="h-10 w-10 rounded-full object-cover" />
              <span className="font-heading font-bold text-lg">
                <span className="text-primary">N'SAHA</span> RADIO
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              N'Saha Radio 96.3 FM — Mytime Radio. Your trusted source for breaking news, in-depth analysis, sports coverage, and entertainment from Ghana and beyond.
            </p>
            <div className="flex gap-3">
              {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full bg-muted/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-base font-bold mb-4 border-b border-muted-foreground/20 pb-2">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {["Home", "About", "Contact", "Privacy Policy", "Terms of Service"].map((link) => (
                <li key={link}>
                  <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-heading text-base font-bold mb-4 border-b border-muted-foreground/20 pb-2">Categories</h4>
            <ul className="space-y-2 text-sm">
              {["Politics", "Business", "Sports", "Entertainment", "Technology", "Health"].map((cat) => (
                <li key={cat}>
                  <Link to={`/category/${cat.toLowerCase()}`} className="text-muted-foreground hover:text-primary transition-colors">{cat}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading text-base font-bold mb-4 border-b border-muted-foreground/20 pb-2">Newsletter</h4>
            <p className="text-muted-foreground text-sm mb-4">Subscribe to get the latest news delivered to your inbox.</p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-2.5 rounded-md bg-muted/10 border border-muted-foreground/20 text-sm text-secondary-foreground placeholder:text-muted-foreground outline-none focus:border-primary"
              />
              <button className="bg-primary text-primary-foreground px-4 py-2.5 rounded-md text-sm font-semibold hover:opacity-90 transition-opacity">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-muted-foreground/10">
        <div className="container py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© 2026 N'Saha Radio 96.3 FM. All rights reserved.</p>
          <p>Mytime Radio — Ghana</p>
        </div>
      </div>

      {/* Back to top */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 w-11 h-11 bg-primary text-primary-foreground rounded-full shadow-lg flex items-center justify-center hover:opacity-90 transition-opacity z-40"
        aria-label="Back to top"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
};

export default Footer;
