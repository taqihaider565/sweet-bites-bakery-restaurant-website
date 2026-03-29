import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { Star, ChevronRight, Cake, Cookie, Croissant, Heart } from "lucide-react";
import heroImage from "@/assets/hero-bakery.jpg";
import cupcakesImg from "@/assets/cupcakes.jpg";
import breadImg from "@/assets/bread.jpg";
import cookiesImg from "@/assets/cookies.jpg";
import cakeWeddingImg from "@/assets/cake-wedding.jpg";
import cakeBirthdayImg from "@/assets/cake-birthday.jpg";
import macaronsImg from "@/assets/macarons.jpg";

const categories = [
  { name: "Cakes", icon: Cake, image: cakeWeddingImg, desc: "Custom cakes for every celebration" },
  { name: "Cupcakes", icon: Heart, image: cupcakesImg, desc: "Bite-sized bursts of happiness" },
  { name: "Breads", icon: Croissant, image: breadImg, desc: "Freshly baked artisan loaves" },
  { name: "Cookies", icon: Cookie, image: cookiesImg, desc: "Decorated with love and care" },
];

const featured = [
  { name: "Rainbow Birthday Cake", price: "$45", image: cakeBirthdayImg, tag: "Best Seller" },
  { name: "French Macarons Box", price: "$28", image: macaronsImg, tag: "Seasonal" },
  { name: "Classic Wedding Cake", price: "$180", image: cakeWeddingImg, tag: "Custom" },
];

const testimonials = [
  { name: "Sarah M.", text: "The birthday cake for my daughter was absolutely stunning! Everyone at the party loved it. Will definitely order again.", rating: 5 },
  { name: "James & Emily", text: "Our wedding cake was a dream come true. Beautiful, delicious, and exactly what we envisioned. Thank you, Sweet Bloom!", rating: 5 },
  { name: "Lisa K.", text: "Best cupcakes in town! I order a box every week for the office. The flavors are always creative and delightful.", rating: 5 },
];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImage} alt="Sweet Bloom Bakery display of cakes, cupcakes and pastries" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-r from-card/90 via-card/70 to-transparent" />
      </div>
      <div className="relative container mx-auto px-4 py-24 md:py-36 lg:py-44">
        <div className="max-w-xl">
          <span className="bakery-badge mb-6 inline-block animate-fade-in">🧁 Baked Fresh Daily</span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-5" style={{ animationDelay: "0.1s" }}>
            Baked with Love,<br />Made for Every <span className="text-primary">Occasion</span>
          </h1>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed max-w-md" style={{ animationDelay: "0.2s" }}>
            From dreamy wedding cakes to playful birthday treats, we craft sweet memories that last a lifetime.
          </p>
          <div className="flex flex-wrap gap-4" style={{ animationDelay: "0.3s" }}>
            <Button asChild size="lg" className="rounded-full text-base font-semibold px-8">
              <Link to="/menu">Order Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full text-base font-semibold px-8 border-primary/30 hover:bg-primary/5">
              <Link to="/gallery">View Gallery <ChevronRight className="w-4 h-4 ml-1" /></Link>
            </Button>
          </div>
        </div>
      </div>
    </section>

    {/* Categories */}
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <span className="bakery-badge mb-3">Our Specialties</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3">What We Bake</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {categories.map((cat) => (
            <Link to="/menu" key={cat.name} className="bakery-card group text-center">
              <div className="aspect-square overflow-hidden">
                <img src={cat.image} alt={cat.name} loading="lazy" width={640} height={640} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-4">
                <cat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <h3 className="font-display font-semibold text-foreground">{cat.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{cat.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Featured */}
    <section className="section-padding bg-cream">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <span className="bakery-badge mb-3">Fan Favorites</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3">Featured Treats</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {featured.map((item) => (
            <div key={item.name} className="bakery-card group">
              <div className="relative aspect-square overflow-hidden">
                <img src={item.image} alt={item.name} loading="lazy" width={640} height={640} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 bakery-badge text-xs">{item.tag}</span>
              </div>
              <div className="p-5">
                <h3 className="font-display font-semibold text-foreground text-lg">{item.name}</h3>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-primary font-bold text-lg">{item.price}</span>
                  <Button asChild variant="outline" size="sm" className="rounded-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground text-xs">
                    <Link to="/contact">Order</Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <span className="bakery-badge mb-3">Kind Words</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3">What Our Customers Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bakery-card p-6 md:p-8">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground/80 leading-relaxed mb-5 text-sm">"{t.text}"</p>
              <p className="font-display font-semibold text-foreground">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding bg-primary/10">
      <div className="container mx-auto text-center max-w-2xl">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">Ready to Order?</h2>
        <p className="text-muted-foreground mb-8">Whether it's a custom cake for a special event or your weekly bread fix, we're here to make it sweet.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="rounded-full font-semibold px-8">
            <Link to="/contact">Get in Touch</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full font-semibold px-8 border-primary/30 hover:bg-primary/5">
            <a href="https://wa.me/15551234567?text=Hi!%20I'd%20like%20to%20place%20an%20order" target="_blank" rel="noopener noreferrer">
              WhatsApp Us
            </a>
          </Button>
        </div>
      </div>
    </section>
  </Layout>
);

export default Index;
