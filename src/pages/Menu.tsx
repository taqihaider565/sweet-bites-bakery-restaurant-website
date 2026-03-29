import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

import cakeWeddingImg from "@/assets/cake-wedding.jpg";
import cakeBirthdayImg from "@/assets/cake-birthday.jpg";
import cakeCustomImg from "@/assets/cake-custom.jpg";
import cupcakesImg from "@/assets/cupcakes.jpg";
import breadImg from "@/assets/bread.jpg";
import cookiesImg from "@/assets/cookies.jpg";
import macaronsImg from "@/assets/macarons.jpg";

const menuData: Record<string, Array<{ name: string; desc: string; price: string; image: string }>> = {
  Cakes: [
    { name: "Classic Wedding Cake", desc: "Elegant tiered cake with floral decorations", price: "$180", image: cakeWeddingImg },
    { name: "Rainbow Birthday Cake", desc: "Colorful layers with vanilla frosting", price: "$45", image: cakeBirthdayImg },
    { name: "Chocolate Drip Cake", desc: "Rich chocolate with berries & gold leaf", price: "$55", image: cakeCustomImg },
  ],
  Cupcakes: [
    { name: "Pastel Cupcake Box (6)", desc: "Assorted flavors with buttercream swirls", price: "$18", image: cupcakesImg },
    { name: "Pastel Cupcake Box (12)", desc: "Party pack with mixed flavors", price: "$32", image: cupcakesImg },
  ],
  Breads: [
    { name: "Artisan Sourdough", desc: "Slow-fermented crusty loaf", price: "$8", image: breadImg },
    { name: "Brioche Rolls (6)", desc: "Soft, buttery dinner rolls", price: "$10", image: breadImg },
  ],
  Cookies: [
    { name: "Decorated Sugar Cookies (12)", desc: "Hand-iced in pastel colors", price: "$24", image: cookiesImg },
    { name: "French Macarons Box (12)", desc: "Assorted flavors in a gift box", price: "$28", image: macaronsImg },
  ],
  "Custom Orders": [
    { name: "Custom Event Cake", desc: "Tell us your vision — we'll bake it!", price: "From $80", image: cakeCustomImg },
    { name: "Custom Cookie Set", desc: "Themed cookies for any occasion", price: "From $30", image: cookiesImg },
  ],
};

const tabs = Object.keys(menuData);

const Menu = () => {
  const [active, setActive] = useState(tabs[0]);

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <span className="bakery-badge mb-3">Explore</span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3">Our Menu</h1>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Every item is baked fresh daily with premium ingredients and lots of love.</p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActive(tab)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  active === tab
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "bg-card text-muted-foreground hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuData[active].map((item) => (
              <div key={item.name} className="bakery-card group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={item.image} alt={item.name} loading="lazy" width={640} height={640} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-foreground text-lg">{item.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-primary font-bold text-lg">{item.price}</span>
                    <Button asChild variant="outline" size="sm" className="rounded-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground text-xs">
                      <Link to="/contact">Order</Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Looking for something special?</p>
            <Button asChild className="rounded-full font-semibold px-8">
              <Link to="/contact">Request Custom Order</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Menu;
