import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Trash2, Plus, Edit, Users, Coffee, LayoutDashboard } from "lucide-react";
import { toast } from "sonner";

interface MenuItem {
  id: string;
  item_name: string;
  category: string;
  description: string | null;
  price: number;
  availability_status: boolean;
}

interface Profile {
  first_name: string;
  last_name: string;
  email: string;
  created_at: string;
}

const AdminDashboard = () => {
  const { user, role, loading } = useAuth();
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [users, setUsers] = useState<Profile[]>([]);
  const [tab, setTab] = useState<"overview" | "menu" | "users">("overview");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [form, setForm] = useState({ item_name: "", category: "Tea", description: "", price: "" });

  useEffect(() => {
    if (!loading && (!user || role !== "admin")) navigate("/");
  }, [user, role, loading, navigate]);

  const fetchData = async () => {
    const [menuRes, usersRes] = await Promise.all([
      supabase.from("menu_items").select("*").order("category"),
      supabase.from("profiles").select("first_name, last_name, email, created_at").order("created_at", { ascending: false }),
    ]);
    if (menuRes.data) setMenuItems(menuRes.data);
    if (usersRes.data) setUsers(usersRes.data);
  };

  useEffect(() => { if (role === "admin") fetchData(); }, [role]);

  const openAdd = () => { setEditItem(null); setForm({ item_name: "", category: "Tea", description: "", price: "" }); setDialogOpen(true); };
  const openEdit = (item: MenuItem) => {
    setEditItem(item);
    setForm({ item_name: item.item_name, category: item.category, description: item.description || "", price: String(item.price) });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (!form.item_name.trim() || !form.price) { toast.error("Name and price are required."); return; }
    const payload = { item_name: form.item_name.trim(), category: form.category, description: form.description.trim() || null, price: parseFloat(form.price) };
    if (editItem) {
      const { error } = await supabase.from("menu_items").update(payload).eq("id", editItem.id);
      if (error) { toast.error(error.message); return; }
      toast.success("Item updated!");
    } else {
      const { error } = await supabase.from("menu_items").insert(payload);
      if (error) { toast.error(error.message); return; }
      toast.success("Item added!");
    }
    setDialogOpen(false);
    fetchData();
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("menu_items").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Item deleted.");
    fetchData();
  };

  const toggleAvailability = async (id: string, current: boolean) => {
    await supabase.from("menu_items").update({ availability_status: !current }).eq("id", id);
    fetchData();
  };

  if (loading) return <div className="flex min-h-screen items-center justify-center pt-16"><p>Loading...</p></div>;

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="mb-8 animate-fade-in">
          <h1 className="font-display text-3xl font-bold md:text-4xl">Admin <span className="text-accent">Dashboard</span></h1>
          <p className="mt-1 text-muted-foreground">Manage your café</p>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex gap-2">
          {([["overview", LayoutDashboard], ["menu", Coffee], ["users", Users]] as const).map(([key, Icon]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium capitalize transition-all ${tab === key ? "bg-primary text-primary-foreground shadow-cafe" : "bg-card text-muted-foreground hover:bg-secondary"}`}
            >
              <Icon className="h-4 w-4" /> {key}
            </button>
          ))}
        </div>

        {/* Overview */}
        {tab === "overview" && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-6">
              <Users className="mb-2 h-6 w-6 text-accent" />
              <p className="text-3xl font-bold font-display">{users.length}</p>
              <p className="text-sm text-muted-foreground">Total Users</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <Coffee className="mb-2 h-6 w-6 text-accent" />
              <p className="text-3xl font-bold font-display">{menuItems.length}</p>
              <p className="text-sm text-muted-foreground">Menu Items</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-6">
              <LayoutDashboard className="mb-2 h-6 w-6 text-accent" />
              <p className="text-3xl font-bold font-display">{menuItems.filter(i => i.availability_status).length}</p>
              <p className="text-sm text-muted-foreground">Available Items</p>
            </div>
          </div>
        )}

        {/* Menu management */}
        {tab === "menu" && (
          <div>
            <div className="mb-5 flex justify-end">
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button onClick={openAdd}><Plus className="mr-2 h-4 w-4" /> Add Item</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>{editItem ? "Edit" : "Add"} Menu Item</DialogTitle></DialogHeader>
                  <div className="space-y-4 mt-4">
                    <div><Label>Name</Label><Input value={form.item_name} onChange={(e) => setForm(f => ({ ...f, item_name: e.target.value }))} /></div>
                    <div><Label>Category</Label>
                      <Select value={form.category} onValueChange={(v) => setForm(f => ({ ...f, category: v }))}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {["Tea", "Coffee", "Breakfast", "Snacks"].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div><Label>Description</Label><Input value={form.description} onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))} /></div>
                    <div><Label>Price (₹)</Label><Input type="number" value={form.price} onChange={(e) => setForm(f => ({ ...f, price: e.target.value }))} /></div>
                    <Button className="w-full" onClick={handleSave}>{editItem ? "Update" : "Add"} Item</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            <div className="space-y-3">
              {menuItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                  <div className="flex-1">
                    <h4 className="font-medium">{item.item_name}</h4>
                    <p className="text-xs text-muted-foreground">{item.category} • ₹{item.price}</p>
                  </div>
                  <Switch checked={item.availability_status} onCheckedChange={() => toggleAvailability(item.id, item.availability_status)} />
                  <Button variant="outline" size="icon" onClick={() => openEdit(item)}><Edit className="h-4 w-4" /></Button>
                  <Button variant="outline" size="icon" onClick={() => handleDelete(item.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Users */}
        {tab === "users" && (
          <div className="space-y-3">
            {users.map((u, i) => (
              <div key={i} className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 font-display font-bold text-accent">
                  {u.first_name[0]}{u.last_name[0]}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{u.first_name} {u.last_name}</h4>
                  <p className="text-xs text-muted-foreground">{u.email}</p>
                </div>
                <p className="text-xs text-muted-foreground">{new Date(u.created_at).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
