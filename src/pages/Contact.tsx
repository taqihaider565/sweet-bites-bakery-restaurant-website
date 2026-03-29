import { useState } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast({ title: "Please fill in all fields", variant: "destructive" });
      return;
    }
    toast({ title: "Message sent! 🎉", description: "We'll get back to you soon." });
    setForm({ name: "", email: "", message: "" });
  };

  const whatsappUrl = `https://wa.me/15551234567?text=${encodeURIComponent("Hi! I'd like to inquire about placing an order.")}`;

  return (
    <Layout>
      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <span className="bakery-badge mb-3">Say Hello</span>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mt-3">Get in Touch</h1>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Have a question or want to place a custom order? We'd love to hear from you!</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {/* Form */}
            <div className="bakery-card p-6 md:p-8">
              <h2 className="font-display text-xl font-semibold text-foreground mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Name</label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    maxLength={100}
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Email</label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    maxLength={255}
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Message</label>
                  <Textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your order or question..."
                    maxLength={1000}
                    rows={5}
                    className="rounded-xl"
                  />
                </div>
                <Button type="submit" className="rounded-full font-semibold mt-2">Send Message</Button>
              </form>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-6">
              <div className="bakery-card p-6">
                <h3 className="font-display font-semibold text-foreground mb-4">Bakery Info</h3>
                <div className="flex flex-col gap-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">123 Sweet Lane, Bakery Town, CA 90210</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">(555) 123-4567</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <span className="text-muted-foreground">hello@sweetbloom.com</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div className="text-muted-foreground">
                      <p>Mon–Fri: 7am – 7pm</p>
                      <p>Sat–Sun: 8am – 5pm</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bakery-card p-6 flex items-center gap-4 bg-accent/30 hover:bg-accent/50 transition-colors"
              >
                <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6 text-accent-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">Chat on WhatsApp</h3>
                  <p className="text-sm text-muted-foreground">Quick replies for orders & inquiries</p>
                </div>
              </a>

              {/* Map */}
              <div className="bakery-card overflow-hidden aspect-video">
                <iframe
                  title="Sweet Bloom Bakery Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.7!2d-118.4!3d34.07!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDA0JzEyLjAiTiAxMTjCsDI0JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
