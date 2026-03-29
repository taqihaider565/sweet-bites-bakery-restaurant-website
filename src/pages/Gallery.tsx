import { useState } from "react";
import Layout from "@/components/Layout";
import { X } from "lucide-react";

import heroImg from "@/assets/hero-bakery.jpg";
import cakeWeddingImg from "@/assets/cake-wedding.jpg";
import cupcakesImg from "@/assets/cupcakes.jpg";
import breadImg from "@/assets/bread.jpg";
import cookiesImg from "@/assets/cookies.jpg";
import cakeBirthdayImg from "@/assets/cake-birthday.jpg";
import macaronsImg from "@/assets/macarons.jpg";
import cakeCustomImg from "@/assets/cake-custom.jpg";

const images = [
  { src: heroImg, alt: "Bakery display", w: 1920, h: 1080 },
  { src: cakeWeddingImg, alt: "Wedding cake with roses", w: 640, h: 640 },
  { src: cupcakesImg, alt: "Pastel cupcakes", w: 640, h: 640 },
  { src: cakeBirthdayImg, alt: "Rainbow birthday cake", w: 640, h: 640 },
  { src: cookiesImg, alt: "Decorated sugar cookies", w: 640, h: 640 },
  { src: macaronsImg, alt: "French macarons box", w: 640, h: 640 },
  { src: cakeCustomImg, alt: "Chocolate drip cake", w: 640, h: 640 },
  { src: breadImg, alt: "Artisan bread", w: 640, h: 640 },
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <span className="bakery-badge mb-3">Eye Candy</span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3">Our Gallery</h1>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">A peek inside our kitchen — birthdays, weddings, and everyday sweetness.</p>
          </div>

          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {images.map((img, i) => (
              <button key={i} onClick={() => setLightbox(i)} className="block w-full rounded-2xl overflow-hidden hover:opacity-90 transition-opacity break-inside-avoid">
                <img src={img.src} alt={img.alt} loading="lazy" width={img.w} height={img.h} className="w-full h-auto" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-foreground/80 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 text-primary-foreground" onClick={() => setLightbox(null)}>
            <X className="w-8 h-8" />
          </button>
          <img
            src={images[lightbox].src}
            alt={images[lightbox].alt}
            className="max-w-full max-h-[85vh] rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </Layout>
  );
};

export default Gallery;
