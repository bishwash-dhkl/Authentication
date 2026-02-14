import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Coffee, Clock, MapPin, Leaf, Egg, Cookie } from "lucide-react";

interface MenuItem {
  id: string;
  item_name: string;
  category: string;
  price: number;
}

const Dashboard = () => {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();
  const [popular, setPopular] = useState<MenuItem[]>([]);

  useEffect(() => {
    if (!loading && !user) navigate("/login");
  }, [user, loading, navigate]);

  useEffect(() => {
    supabase.from("menu_items").select("id, item_name, category, price").eq("availability_status", true).limit(6).then(({ data }) => {
      if (data) setPopular(data);
    });
  }, []);

  if (loading) return <div className="flex min-h-screen items-center justify-center pt-16"><p>Loading...</p></div>;

  const categoryIcons: Record<string, typeof Coffee> = { Tea: Leaf, Coffee: Coffee, Breakfast: Egg, Snacks: Cookie };

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="mb-10 animate-fade-in">
          <h1 className="font-display text-3xl font-bold md:text-4xl">
            Welcome, <span className="text-accent">{profile?.first_name || "Guest"}</span>!
          </h1>
          <p className="mt-1 text-muted-foreground">Your personal Eak Surup Café dashboard</p>
        </div>

        {/* Welcome Message */}
        <div className="mb-10 rounded-xl border border-border bg-gradient-to-r from-accent/5 to-accent/10 p-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20">
              <Coffee className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h2 className="font-display text-xl font-bold">Welcome back, {profile?.first_name}!</h2>
              <p className="text-muted-foreground">Ready for your next perfect cup?</p>
            </div>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            As a valued member of Eak Surup Café, you have access to our exclusive menu, personalized recommendations,
            and special member discounts. Browse our latest offerings below and discover your new favorites.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Coffee, title: "Your Favorites", desc: "12 items saved", value: "12" },
            { icon: Clock, title: "Visit Streak", desc: "7 days in a row", value: "7" },
            { icon: MapPin, title: "Total Visits", desc: "Since joining", value: "47" },
            { icon: Leaf, title: "Points Earned", desc: "For rewards", value: "1,250" },
          ].map((c, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-6 text-center">
              <c.icon className="mx-auto mb-3 h-8 w-8 text-accent" />
              <div className="text-2xl font-bold text-accent mb-1">{c.value}</div>
              <h3 className="font-display text-sm font-semibold mb-1">{c.title}</h3>
              <p className="text-xs text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>

        {/* Info cards */}
        <div className="mb-10 grid gap-5 sm:grid-cols-3">
          {[
            { icon: Coffee, title: "Our Story", desc: "Founded in 2020, Eak Surup Café has been serving Manigram's finest teas, coffees, and breakfasts. Every cup is crafted with care using premium ingredients." },
            { icon: Clock, title: "Opening Hours", desc: "Mon – Sun: 6:00 AM – 9:00 PM. We're here for your morning coffee, afternoon tea, or evening unwind. Extended hours on weekends!" },
            { icon: MapPin, title: "Visit Us", desc: "Located in the heart of Manigram. Easy parking, wheelchair accessible, and just a short walk from the main market area." },
          ].map((c, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-6">
              <c.icon className="mb-3 h-6 w-6 text-accent" />
              <h3 className="font-display text-lg font-semibold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>

        {/* Popular items */}
        <h2 className="mb-5 font-display text-2xl font-bold">Popular Items</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popular.map((item) => {
            const Icon = categoryIcons[item.category] || Coffee;
            return (
              <div key={item.id} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{item.item_name}</h4>
                  <p className="text-xs text-muted-foreground">{item.category}</p>
                </div>
                <span className="font-display font-bold text-accent">₹{item.price}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
