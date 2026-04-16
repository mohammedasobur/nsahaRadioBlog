import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Menu, X, Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useQuery } from "@tanstack/react-query";
import { getCategories } from "@/api/categories";
import logo from "@/assets/nsaha-radio-logo.jpeg";

// Fallback nav items shown while categories load or if fetch fails
const staticNavItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const MainNav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  // ✅ Fetch real categories from API
  const { data: categoriesRes } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    staleTime: 5 * 60 * 1000, // cache for 5 mins — nav doesn't need to refetch constantly
  });

  const categories = Array.isArray(categoriesRes?.data) ? categoriesRes.data : [];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={`sticky top-0 z-50 bg-card transition-shadow duration-300 ${isScrolled ? "shadow-lg" : "shadow-sm"}`}>
        <div className="container flex items-center justify-between py-3">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src={logo} alt="N'Saha Radio 96.3 FM" className="h-12 w-12 rounded-full object-cover" />
            <div className="hidden sm:block">
              <span className="font-heading text-xl font-bold text-primary">N'SAHA</span>
              <span className="font-heading text-xl font-bold text-foreground ml-1">RADIO</span>
              <p className="text-xs text-muted-foreground -mt-1">96.3 FM • Mytime Radio</p>
            </div>
          </Link>

          {/* Desktop nav — Home + dynamic categories + About + Contact */}
          <div className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md hover:bg-muted"
            >
              Home
            </Link>

            {categories.map((cat: any) => (
              <Link
                key={cat._id}
                to={`/category/${cat.slug}`}
                className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md hover:bg-muted"
              >
                {cat.name}
              </Link>
            ))}

            <Link
              to="/about"
              className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md hover:bg-muted"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors rounded-md hover:bg-muted"
            >
              Contact
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-full hover:bg-muted transition-colors text-foreground"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-muted transition-colors text-foreground"
              aria-label="Toggle dark mode"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-muted transition-colors text-foreground"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu — Home + dynamic categories + About + Contact */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border bg-card">
            <div className="container py-4 flex flex-col gap-1">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
              >
                Home
              </Link>

              {categories.map((cat: any) => (
                <Link
                  key={cat._id}
                  to={`/category/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
                >
                  {cat.name}
                </Link>
              ))}

              <Link
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
              >
                About
              </Link>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 text-sm font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Search overlay */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[60] bg-secondary/90 flex items-start justify-center pt-32"
          onClick={() => setSearchOpen(false)}
        >
          <div className="w-full max-w-2xl px-4" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={24} />
              <input
                autoFocus
                type="text"
                placeholder="Search articles..."
                className="w-full bg-card text-foreground text-lg pl-14 pr-12 py-5 rounded-lg shadow-2xl outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X size={24} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MainNav;