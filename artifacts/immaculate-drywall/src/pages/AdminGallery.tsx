import { useState, useEffect, useCallback, useRef } from "react";
import { Trash2, Star, Upload, Loader2, AlertCircle, CheckCircle2, Image, Lock } from "lucide-react";

interface GalleryItem {
  id: number;
  title: string;
  location: string;
  isHero: boolean;
  beforeUrl: string;
  afterUrl: string;
  category: string | null;
  damageDescription: string | null;
  repairDescription: string | null;
  completionTime: string | null;
  createdAt: string;
}

function getToken(): string | null {
  return sessionStorage.getItem("admin_token");
}

function setToken(token: string) {
  sessionStorage.setItem("admin_token", token);
}

function clearToken() {
  sessionStorage.removeItem("admin_token");
}

function authHeaders(): Record<string, string> {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

function LoginGate({ onLogin }: { onLogin: () => void }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (res.status === 429) {
        setError("Too many login attempts. Please wait 15 minutes.");
        return;
      }

      if (!res.ok) {
        setError("Invalid password.");
        return;
      }

      const data = await res.json();
      if (data.token) {
        setToken(data.token);
        onLogin();
      } else {
        setError("Login failed.");
      }
    } catch {
      setError("Connection error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl border border-border p-8 shadow-sm w-full max-w-md">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
            <Lock className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-display font-extrabold text-primary">Admin Login</h1>
            <p className="text-sm text-muted-foreground">Enter the admin password to continue.</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-destructive/10 border border-destructive/30 rounded-xl flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label htmlFor="admin-password" className="sr-only">Admin password</label>
          <input
            id="admin-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            autoFocus
            className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent mb-4"
          />
          <button
            type="submit"
            disabled={loading || !password}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
            {loading ? "Logging in…" : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminGallery() {
  const [authenticated, setAuthenticated] = useState(false);
  const [verifying, setVerifying] = useState(!!getToken());
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [damageDesc, setDamageDesc] = useState("");
  const [repairDesc, setRepairDesc] = useState("");
  const [completionTime, setCompletionTime] = useState("");
  const [beforeFile, setBeforeFile] = useState<File | null>(null);
  const [afterFile, setAfterFile] = useState<File | null>(null);
  const beforeInputRef = useRef<HTMLInputElement>(null);
  const afterInputRef = useRef<HTMLInputElement>(null);

  const fetchItems = useCallback(async () => {
    try {
      const res = await fetch("/api/gallery");
      if (!res.ok) throw new Error("Failed to fetch gallery items");
      const data = await res.json();
      setItems(data.items);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load gallery");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!verifying && !authenticated) return;
    if (verifying) {
      const token = getToken();
      if (!token) {
        setVerifying(false);
        return;
      }
      fetch("/api/admin/verify", { headers: { Authorization: `Bearer ${token}` } })
        .then((res) => {
          if (res.ok) {
            setAuthenticated(true);
          } else {
            clearToken();
          }
        })
        .catch(() => { clearToken(); })
        .finally(() => setVerifying(false));
      return;
    }
    if (authenticated) fetchItems();
  }, [fetchItems, authenticated, verifying]);

  function handleAuthError() {
    clearToken();
    setAuthenticated(false);
    setError(null);
  }

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!beforeFile || !afterFile || !title.trim() || !location.trim()) {
      setError("All fields are required");
      return;
    }

    setUploading(true);
    setError(null);
    setSuccess(null);

    try {
      const formData = new FormData();
      formData.append("beforeImage", beforeFile);
      formData.append("afterImage", afterFile);
      formData.append("title", title.trim());
      formData.append("location", location.trim());
      if (category) formData.append("category", category);
      if (damageDesc.trim()) formData.append("damageDescription", damageDesc.trim());
      if (repairDesc.trim()) formData.append("repairDescription", repairDesc.trim());
      if (completionTime.trim()) formData.append("completionTime", completionTime.trim());

      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: authHeaders(),
        body: formData,
      });

      if (res.status === 401) { handleAuthError(); return; }

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || `Upload failed (${res.status})`);
      }

      setSuccess("Photos uploaded successfully!");
      setTitle("");
      setLocation("");
      setCategory("");
      setDamageDesc("");
      setRepairDesc("");
      setCompletionTime("");
      setBeforeFile(null);
      setAfterFile(null);
      if (beforeInputRef.current) beforeInputRef.current.value = "";
      if (afterInputRef.current) afterInputRef.current.value = "";

      await fetchItems();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSetHero = async (id: number) => {
    setError(null);
    try {
      const res = await fetch(`/api/gallery/${id}/hero`, {
        method: "POST",
        headers: authHeaders(),
      });
      if (res.status === 401) { handleAuthError(); return; }
      if (!res.ok) throw new Error("Failed to set hero");
      setSuccess("Hero image updated!");
      await fetchItems();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to set hero");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this gallery item?")) return;
    setError(null);
    try {
      const res = await fetch(`/api/gallery/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      if (res.status === 401) { handleAuthError(); return; }
      if (!res.ok) throw new Error("Failed to delete");
      setSuccess("Item deleted.");
      await fetchItems();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete");
    }
  };

  if (verifying) {
    return (
      <div className="min-h-screen bg-muted/30 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-accent" />
      </div>
    );
  }

  if (!authenticated) {
    return <LoginGate onLogin={() => { setAuthenticated(true); setLoading(true); }} />;
  }

  return (
    <div className="min-h-screen bg-muted/30 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-display font-extrabold text-primary">Gallery Admin</h1>
          <button
            onClick={handleAuthError}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Logout
          </button>
        </div>
        <p className="text-muted-foreground mb-8">Upload before & after photos, manage gallery items, and set the hero image.</p>

        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-xl flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
            <p className="text-sm text-destructive">{error}</p>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
            <p className="text-sm text-green-700">{success}</p>
          </div>
        )}

        <form onSubmit={handleUpload} className="bg-white rounded-2xl border border-border p-6 mb-10 shadow-sm">
          <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
            <Upload className="w-5 h-5 text-accent" /> Upload New Pair
          </h2>

          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="gallery-title" className="block text-sm font-medium text-foreground mb-1.5">Title</label>
              <input
                id="gallery-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Ceiling Water Damage Repair"
                maxLength={150}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="gallery-location" className="block text-sm font-medium text-foreground mb-1.5">Location</label>
              <input
                id="gallery-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Lehi, UT"
                maxLength={100}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="gallery-category" className="block text-sm font-medium text-foreground mb-1.5">Category</label>
              <select
                id="gallery-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
              >
                <option value="">— None —</option>
                <option value="hole">Hole Repair</option>
                <option value="crack">Crack Repair</option>
                <option value="ceiling">Ceiling Repair</option>
                <option value="water-damage">Water Damage</option>
              </select>
            </div>
            <div>
              <label htmlFor="gallery-completion-time" className="block text-sm font-medium text-foreground mb-1.5">Completion Time</label>
              <input
                id="gallery-completion-time"
                type="text"
                value={completionTime}
                onChange={(e) => setCompletionTime(e.target.value)}
                placeholder="e.g. 2 hours"
                maxLength={500}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label htmlFor="gallery-damage-desc" className="block text-sm font-medium text-foreground mb-1.5">Damage Description</label>
              <input
                id="gallery-damage-desc"
                type="text"
                value={damageDesc}
                onChange={(e) => setDamageDesc(e.target.value)}
                placeholder="e.g. 6-inch hole from doorknob impact"
                maxLength={500}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="gallery-repair-desc" className="block text-sm font-medium text-foreground mb-1.5">Repair Description</label>
              <input
                id="gallery-repair-desc"
                type="text"
                value={repairDesc}
                onChange={(e) => setRepairDesc(e.target.value)}
                placeholder="e.g. Patched, taped, textured & painted"
                maxLength={500}
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <div>
              <label htmlFor="gallery-before-image" className="block text-sm font-medium text-foreground mb-1.5">Before Image</label>
              <input
                id="gallery-before-image"
                ref={beforeInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => setBeforeFile(e.target.files?.[0] ?? null)}
                className="w-full text-sm text-muted-foreground file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 cursor-pointer"
              />
            </div>
            <div>
              <label htmlFor="gallery-after-image" className="block text-sm font-medium text-foreground mb-1.5">After Image</label>
              <input
                id="gallery-after-image"
                ref={afterInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => setAfterFile(e.target.files?.[0] ?? null)}
                className="w-full text-sm text-muted-foreground file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 cursor-pointer"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={uploading || !beforeFile || !afterFile || !title.trim() || !location.trim()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-white font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
            {uploading ? "Uploading…" : "Upload Pair"}
          </button>
        </form>

        <h2 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
          <Image className="w-5 h-5 text-accent" /> Gallery Items ({items.length})
        </h2>

        {loading ? (
          <div className="text-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-accent mx-auto mb-3" />
            <p className="text-muted-foreground text-sm">Loading gallery…</p>
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-border">
            <Image className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
            <p className="text-muted-foreground">No gallery items yet. Upload your first before & after pair above.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className={`bg-white rounded-2xl border p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center shadow-sm ${item.isHero ? "border-accent ring-2 ring-accent/20" : "border-border"}`}
              >
                <div className="flex gap-3 shrink-0">
                  <img
                    src={item.beforeUrl}
                    alt={`Before — ${item.title}`}
                    loading="lazy"
                    width={96}
                    height={72}
                    className="w-24 h-18 object-cover rounded-lg border border-border"
                  />
                  <img
                    src={item.afterUrl}
                    alt={`After — ${item.title}`}
                    loading="lazy"
                    width={96}
                    height={72}
                    className="w-24 h-18 object-cover rounded-lg border border-border"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-primary text-sm truncate">{item.title}</h3>
                    {item.isHero && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/10 text-accent text-xs font-semibold shrink-0">
                        <Star className="w-3 h-3 fill-accent" /> Hero
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">{item.location}</p>
                </div>

                <div className="flex gap-2 shrink-0">
                  {!item.isHero && (
                    <button
                      onClick={() => handleSetHero(item.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-border hover:border-accent hover:text-accent transition-colors"
                      title="Set as hero image"
                    >
                      <Star className="w-3.5 h-3.5" /> Set Hero
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-border text-destructive hover:bg-destructive/10 hover:border-destructive/30 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
