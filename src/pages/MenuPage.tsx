import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Coffee, Leaf, Egg, Cookie } from "lucide-react";

interface MenuItem {
  id: string;
  item_name: string;
  category: string;
  description: string | null;
  price: number;
  availability_status: boolean;
}

const categoryIcons: Record<string, typeof Coffee> = {
  Tea: Leaf,
  Coffee: Coffee,
  Breakfast: Egg,
  Snacks: Cookie,
};

const MenuPage = () => {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    supabase.from("menu_items").select("*").order("category").then(({ data }) => {
      if (data) setItems(data);
    });
  }, []);

  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const filtered = activeCategory === "All" ? items : items.filter((i) => i.category === activeCategory);

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center animate-fade-in">
          <h1 className="font-display text-4xl font-bold md:text-5xl">Our <span className="text-accent">Menu</span></h1>
          <p className="mt-2 text-muted-foreground">Freshly prepared with love, every day</p>
        </div>

        {/* Category tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-cafe"
                  : "bg-card text-muted-foreground hover:bg-secondary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, i) => {
            const Icon = categoryIcons[item.category] || Coffee;
            return (
              <div
                key={item.id}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:shadow-cafe hover:-translate-y-1"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10">
                      <Icon className="h-4 w-4 text-accent" />
                    </div>
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{item.category}</span>
                  </div>
                  {!item.availability_status && (
                    <span className="rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs font-medium text-destructive">Unavailable</span>
                  )}
                </div>
                <h3 className="font-display text-lg font-semibold">{item.item_name}</h3>
                {item.description && <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>}
                <p className="mt-3 font-display text-xl font-bold text-accent">₹{item.price}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
