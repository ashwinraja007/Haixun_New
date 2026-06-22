import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { Upload, Image as ImageIcon, Plus, Edit, Trash2, Globe, Eye, FileText, ArrowLeft } from "lucide-react";

interface Article {
  id: number;
  language_code: string;
  title: string;
  subtitle: string;
  content: string;
  excerpt: string;
  slug: string;
  featured_image: string;
  published_at: string;
}

export default function BlogManagement() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [articles, setArticles] = useState<Article[]>([]);
  const [filterLang, setFilterLang] = useState<string>("all");
  
  // Editor view toggle (list vs edit)
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    language_code: "en",
    title: "",
    subtitle: "",
    content: "",
    excerpt: "",
    slug: "",
    featured_image: ""
  });
  const [uploading, setUploading] = useState(false);

  // Fetch articles
  const fetchArticles = () => {
    setLoading(true);
    fetch(`http://127.0.0.1:5001/api/articles?lang=${filterLang}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setArticles(data);
        } else {
          setArticles([]);
        }
      })
      .catch(err => {
        console.error("Error fetching articles:", err);
        toast({ variant: "destructive", title: "Fetch Failed", description: "Failed to connect to backend server" });
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchArticles();
  }, [filterLang]);

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [id]: value };
      // Auto-generate slug from title if we are creating new post
      if (id === "title" && !editingId) {
        updated.slug = value
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, "")
          .trim()
          .replace(/\s+/g, "-")
          .replace(/-+/g, "-");
      }
      return updated;
    });
  };

  // Handle select changes
  const handleLangChange = (val: string) => {
    setFormData(prev => ({ ...prev, language_code: val }));
  };

  // Image Upload helper
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const fileToBase64 = (f: File): Promise<string> => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(f);
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = (error) => reject(error);
        });
      };

      const base64Data = await fileToBase64(file);
      const res = await fetch("http://127.0.0.1:5001/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file: base64Data, name: file.name })
      });

      if (!res.ok) {
        const errJson = await res.json();
        throw new Error(errJson.error || "Failed to upload file to backend server");
      }

      const uploadResult = await res.json();
      setFormData(prev => ({ ...prev, featured_image: uploadResult.url }));
      toast({ title: "Upload Success", description: "Blog featured image uploaded!" });
    } catch (err: any) {
      console.error("Upload error:", err);
      toast({ variant: "destructive", title: "Upload Failed", description: err.message || "Failed to upload image" });
    } finally {
      setUploading(false);
    }
  };

  // Open Editor for Creating
  const handleCreateNew = () => {
    setFormData({
      language_code: "en",
      title: "",
      subtitle: "",
      content: "",
      excerpt: "",
      slug: "",
      featured_image: ""
    });
    setEditingId(null);
    setIsEditing(true);
  };

  // Open Editor for Editing
  const handleEdit = (article: Article) => {
    setFormData({
      language_code: article.language_code,
      title: article.title,
      subtitle: article.subtitle || "",
      content: article.content,
      excerpt: article.excerpt || "",
      slug: article.slug,
      featured_image: article.featured_image || ""
    });
    setEditingId(article.id);
    setIsEditing(true);
  };

  // Save changes
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.content || !formData.slug) {
      toast({ variant: "destructive", title: "Required Fields", description: "Please enter Title, Content, and Slug." });
      return;
    }

    setLoading(true);
    const url = editingId 
      ? `http://127.0.0.1:5001/api/admin/articles/${editingId}`
      : "http://127.0.0.1:5001/api/admin/articles";
    const method = editingId ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const resData = await response.json();
      if (response.ok) {
        toast({ title: "Success", description: editingId ? "Article updated successfully!" : "Article created successfully!" });
        setIsEditing(false);
        setEditingId(null);
        fetchArticles();
      } else {
        throw new Error(resData.details || resData.error || "Failed to save blog post");
      }
    } catch (err: any) {
      toast({ variant: "destructive", title: "Error", description: err.message });
    } finally {
      setLoading(false);
    }
  };

  // Delete article
  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this blog post? This action cannot be undone.")) return;

    setLoading(true);
    try {
      const response = await fetch(`http://127.0.0.1:5001/api/admin/articles/${id}`, {
        method: "DELETE"
      });
      if (response.ok) {
        toast({ title: "Deleted", description: "The blog post has been deleted successfully." });
        fetchArticles();
      } else {
        throw new Error("Failed to delete post from MySQL");
      }
    } catch (err: any) {
      toast({ variant: "destructive", title: "Delete Failed", description: err.message });
    } finally {
      setLoading(false);
    }
  };

  if (isEditing) {
    return (
      <div className="max-w-4xl space-y-6 animate-fade-in font-sans">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon" className="rounded-xl border-slate-200" onClick={() => setIsEditing(false)}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">
              {editingId ? "Edit Blog Post" : "Create Blog Post"}
            </h2>
            <p className="text-slate-500 text-sm mt-0.5 font-sans">
              {editingId ? "Modify article settings and body copy." : "Draft a new article for global distribution."}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-lg font-bold text-slate-800 font-sans flex items-center gap-2">
                <FileText className="w-5 h-5 text-red-600" /> Article Details
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-1.5 md:col-span-2">
                  <Label htmlFor="title" className="text-xs font-semibold text-slate-600 font-sans">Title *</Label>
                  <Input id="title" value={formData.title} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500" placeholder="e.g. Haixun Global Expands Logistics Network" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold text-slate-600 font-sans">Language *</Label>
                  <Select value={formData.language_code} onValueChange={handleLangChange}>
                    <SelectTrigger className="rounded-xl border-slate-200 bg-white">
                      <SelectValue placeholder="Language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English (US)</SelectItem>
                      <SelectItem value="zh">Chinese (CN)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="subtitle" className="text-xs font-semibold text-slate-600 font-sans">Subtitle</Label>
                  <Input id="subtitle" value={formData.subtitle} onChange={handleChange} className="rounded-xl border-slate-200" placeholder="Brief subtitle explaining the article" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="slug" className="text-xs font-semibold text-slate-600 font-sans">Slug (URL Path) *</Label>
                  <Input id="slug" value={formData.slug} onChange={handleChange} className="rounded-xl border-slate-200" placeholder="e.g. haixun-global-expands-network" />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="excerpt" className="text-xs font-semibold text-slate-600 font-sans">Excerpt / Short Description</Label>
                <Textarea id="excerpt" value={formData.excerpt} onChange={handleChange} rows={2} className="rounded-xl border-slate-200" placeholder="A single-paragraph summary for the blog listing page" />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="content" className="text-xs font-semibold text-slate-600 font-sans">Article Content Body (Markdown or Plain Text) *</Label>
                <Textarea id="content" value={formData.content} onChange={handleChange} rows={12} className="rounded-xl border-slate-200 font-mono text-sm leading-relaxed" placeholder="Write your post content here..." />
              </div>
            </CardContent>
          </Card>

          {/* Media upload */}
          <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-lg font-bold text-slate-800 font-sans">Featured Image</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-600 font-sans">Upload Image</Label>
                <div className="flex gap-3">
                  <Input id="featured_image" value={formData.featured_image} onChange={handleChange} className="rounded-xl border-slate-200" placeholder="Image URL (e.g. /Dubai.jpg or uploaded CDN url)" />
                  <div className="relative">
                    <input type="file" accept="image/*" id="featured_image_file" className="hidden" onChange={handleFileUpload} disabled={uploading} />
                    <Button type="button" variant="outline" className="rounded-xl border-slate-200" onClick={() => document.getElementById("featured_image_file")?.click()}>
                      <Upload className="w-4 h-4 mr-2" />
                      {uploading ? "Uploading..." : "Upload"}
                    </Button>
                  </div>
                </div>
                {formData.featured_image && (
                  <div className="mt-3 flex flex-col gap-2">
                    <div className="text-xs flex items-center gap-1.5 text-slate-500">
                      <ImageIcon className="w-3.5 h-3.5" /> File Ref: {formData.featured_image}
                    </div>
                    <div className="relative w-64 h-36 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50 flex items-center justify-center">
                      <img src={formData.featured_image} alt="Featured Preview" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
            <Button type="button" variant="outline" className="rounded-xl px-6 py-5 font-semibold" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl shadow-lg shadow-red-500/10 border border-red-500/20 px-10 py-5 font-semibold">
              {loading ? "Saving Blog Post..." : "Save Blog Post"}
            </Button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-6xl space-y-6 animate-fade-in font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">Blog & News Management</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-sans">Manage articles, news posts, and global company updates stored in the Hostinger MySQL database.</p>
        </div>
        <div className="flex gap-3">
          <Select value={filterLang} onValueChange={setFilterLang}>
            <SelectTrigger className="w-[150px] rounded-xl border-slate-200 bg-white">
              <SelectValue placeholder="Filter Lang" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Languages</SelectItem>
              <SelectItem value="en">English Only</SelectItem>
              <SelectItem value="zh">Chinese Only</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handleCreateNew} className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl shadow-md px-5 font-semibold">
            <Plus className="w-4 h-4 mr-1.5" /> New Post
          </Button>
        </div>
      </div>

      <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
        <CardContent className="p-0">
          {loading && articles.length === 0 ? (
            <div className="p-12 text-center text-slate-500">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto mb-4"></div>
              Loading blog posts...
            </div>
          ) : articles.length === 0 ? (
            <div className="p-12 text-center text-slate-500 font-sans">
              <FileText className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="font-semibold text-slate-700">No Articles Found</p>
              <p className="text-xs text-slate-400 mt-1">Add your first database article to publish to the site.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-100 text-slate-600 text-xs font-semibold uppercase tracking-wider">
                    <th className="px-6 py-4">Image</th>
                    <th className="px-6 py-4">Title & Excerpt</th>
                    <th className="px-6 py-4">Language</th>
                    <th className="px-6 py-4">Slug</th>
                    <th className="px-6 py-4">Published At</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {articles.map((art) => (
                    <tr key={art.id} className="hover:bg-slate-50/40 transition-colors">
                      <td className="px-6 py-4 shrink-0">
                        <div className="w-16 h-10 rounded-lg overflow-hidden border border-slate-200 bg-slate-50 flex items-center justify-center">
                          {art.featured_image ? (
                            <img src={art.featured_image} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <ImageIcon className="w-4 h-4 text-slate-300" />
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 max-w-sm">
                        <p className="font-semibold text-slate-800 line-clamp-1">{art.title}</p>
                        <p className="text-slate-400 text-xs line-clamp-1 mt-0.5">{art.excerpt || art.subtitle || "No summary provided."}</p>
                      </td>
                      <td className="px-6 py-4 shrink-0">
                        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                          <Globe className="w-3 h-3 text-slate-400" />
                          {art.language_code === "zh" ? "Chinese (CN)" : "English (US)"}
                        </span>
                      </td>
                      <td className="px-6 py-4 shrink-0 max-w-[120px] truncate font-mono text-xs text-slate-500">
                        {art.slug}
                      </td>
                      <td className="px-6 py-4 shrink-0 text-xs text-slate-400">
                        {new Date(art.published_at).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button size="icon" variant="ghost" className="h-8.5 w-8.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100" onClick={() => handleEdit(art)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-8.5 w-8.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100" onClick={() => window.open(`/blog/${art.slug}`, "_blank")}>
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-8.5 w-8.5 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50" onClick={() => handleDelete(art.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
