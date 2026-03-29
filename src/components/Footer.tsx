import { Link } from "react-router-dom";
import { Cake, Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-cream border-t border-border">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-foreground mb-4">
            <Cake className="w-6 h-6 text-primary" />
            Sweet Bloom
          </Link>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Crafting sweet moments since 2015. Every bite tells a story of love, care, and the finest ingredients.
          </p>
          <div className="flex gap-3 mt-5">
            <a href="#" className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold text-foreground mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2.5">
            {[{ name: "Menu", path: "/menu" }, { name: "Gallery", path: "/gallery" }, { name: "Contact", path: "/contact" }].map((l) => (
              <Link key={l.path} to={l.path} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                {l.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold text-foreground mb-4">Get in Touch</h4>
          <div className="flex flex-col gap-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> 123 Sweet Lane, Bakery Town</span>
            <span className="flex items-center gap-2"><Phone className="w-4 h-4 text-primary" /> (555) 123-4567</span>
            <span className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> hello@sweetbloom.com</span>
          </div>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-border text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Sweet Bloom Bakery. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
