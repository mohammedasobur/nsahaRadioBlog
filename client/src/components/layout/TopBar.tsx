import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const TopBar = () => {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="hidden md:block bg-secondary text-secondary-foreground text-sm">
      <div className="container flex items-center justify-between py-2">
        <span className="text-muted-foreground">{currentDate}</span>
        <div className="flex items-center gap-4">
          <a href="/contact" className="hover:text-primary transition-colors">Contact Us</a>
          <a href="/login" className="hover:text-primary transition-colors">Login / Register</a>
          <div className="flex items-center gap-2 ml-2 border-l border-muted-foreground/20 pl-3">
            <a href="#" className="hover:text-primary transition-colors"><Facebook size={14} /></a>
            <a href="#" className="hover:text-primary transition-colors"><Twitter size={14} /></a>
            <a href="#" className="hover:text-primary transition-colors"><Instagram size={14} /></a>
            <a href="#" className="hover:text-primary transition-colors"><Linkedin size={14} /></a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
