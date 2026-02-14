import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Coffee, Clock, MapPin, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-cafe.jpg";

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Eak Surup Café" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-foreground/30" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="mx-auto max-w-3xl animate-fade-in">
            <div className="mb-4 flex items-center justify-center gap-2">
              <Coffee className="h-8 w-8 text-accent" />
            </div>
            <h1 className="mb-2 font-display text-5xl font-bold tracking-tight text-primary-foreground md:text-7xl">
              Eak Surup <span className="text-gradient-gold">Café</span>
            </h1>
            <p className="mb-8 font-body text-lg tracking-widest text-primary-foreground/70 uppercase">
              Tea • Coffee • Breakfast | Manigram
            </p>
            <p className="mx-auto mb-10 max-w-xl text-primary-foreground/80 text-lg">
              Where every sip tells a story. Experience the finest teas, handcrafted coffees, and heartwarming breakfasts in the heart of Manigram.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link to="/menu">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 text-base font-semibold shadow-cafe">
                  View Our Menu <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/signup">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 text-base">
                  Join Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="font-display text-3xl font-bold mb-6 md:text-4xl">
              Our <span className="text-accent">Story</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Founded in 2020, Eak Surup Café began as a small family-owned establishment in the heart of Manigram.
              Our passion for exceptional tea and coffee led us to source the finest ingredients from around the world,
              creating a haven where every cup tells a story of tradition, quality, and community.
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">500+</div>
                <p className="text-muted-foreground">Happy Customers Daily</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">50+</div>
                <p className="text-muted-foreground">Premium Tea Varieties</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">4.8★</div>
                <p className="text-muted-foreground">Average Customer Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-center font-display text-3xl font-bold mb-12 md:text-4xl">
            Why Choose <span className="text-accent">Eak Surup</span>?
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: Coffee, title: "Premium Quality", desc: "Carefully sourced beans and leaves from sustainable farms, expertly roasted and brewed to perfection every time." },
              { icon: Clock, title: "Open Daily", desc: "6:00 AM – 9:00 PM, seven days a week. Your morning ritual, afternoon break, or evening unwind starts here." },
              { icon: MapPin, title: "Prime Location", desc: "Conveniently located in the bustling heart of Manigram, easy to find and perfect for quick visits or relaxed stays." },
            ].map((f, i) => (
              <div key={i} className="group rounded-xl border border-border bg-card p-8 text-center transition-all hover:shadow-cafe hover:-translate-y-1" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                  <f.icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="mb-2 font-display text-xl font-semibold">{f.title}</h3>
                <p className="text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Preview */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-center font-display text-3xl font-bold mb-12 md:text-4xl">
            Our <span className="text-accent">Signature</span> Menu
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { name: "Masala Chai", desc: "Traditional Indian spiced tea with cardamom, ginger, and cinnamon", price: "₹45" },
              { name: "Cold Brew Coffee", desc: "Smooth, refreshing cold-brewed coffee served over ice", price: "₹120" },
              { name: "Aloo Paratha", desc: "Flaky, buttery flatbread stuffed with spiced potatoes", price: "₹80" },
              { name: "Green Tea Latte", desc: "Matcha blended with steamed milk and honey", price: "₹150" },
            ].map((item, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-6 text-center hover:shadow-cafe transition-shadow">
                <h3 className="font-display text-lg font-semibold mb-2">{item.name}</h3>
                <p className="text-sm text-muted-foreground mb-3">{item.desc}</p>
                <span className="font-display font-bold text-accent text-lg">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-center font-display text-3xl font-bold mb-12 md:text-4xl">
            What Our <span className="text-accent">Customers</span> Say
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { name: "Priya Sharma", role: "Regular Customer", text: "Eak Surup is my go-to place for morning chai. The quality is unmatched, and the staff always remembers my order!" },
              { name: "Rahul Kumar", role: "Coffee Lover", text: "Their cold brew is incredible. Perfect balance of flavor and smoothness. Worth the drive from across town." },
              { name: "Anjali Patel", role: "Breakfast Enthusiast", text: "The aloo paratha here is heavenly. Crispy outside, soft inside, and the chutney is homemade. Highly recommend!" },
            ].map((testimonial, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-6">
                <div className="mb-4">
                  <div className="flex text-accent mb-2">
                    {"★".repeat(5)}
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.text}"</p>
                </div>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cafe-gradient py-20 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold mb-4 md:text-4xl">Ready for a Perfect Cup?</h2>
          <p className="mx-auto mb-8 max-w-md text-primary-foreground/70">
            Sign up to save your favorites, track orders, and enjoy exclusive member perks.
          </p>
          <Link to="/signup">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 px-10 text-base font-semibold">
              Get Started Free
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-10">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Coffee className="h-5 w-5 text-accent" />
            <span className="font-display text-lg font-bold">Eak Surup Café</span>
          </div>
          <p className="text-sm text-muted-foreground">Tea • Coffee • Breakfast | Manigram</p>
          <p className="mt-2 text-xs text-muted-foreground">© 2026 Eak Surup Café. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
