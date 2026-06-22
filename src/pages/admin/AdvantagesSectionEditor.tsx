import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "react-i18next";
import { supabase } from "@/integrations/supabase/client";
import { Upload, Image as ImageIcon, Check } from "lucide-react";

interface AdvantageItem {
  id?: number;
  advantage_key: string;
  language_code: string;
  title: string;
  description: string;
  image_path: string;
  icon_name: string;
}

interface SectionHeaders {
  title: string;
  subtitle: string;
}

export default function AdvantagesSectionEditor() {
  const [lang, setLang] = useState("en");
  const { t } = useTranslation();
  const { toast } = useToast();
  
  const [headers, setHeaders] = useState<SectionHeaders>({
    title: "",
    subtitle: ""
  });
  
  const [advantages, setAdvantages] = useState<AdvantageItem[]>([]);
  const [selectedAdvantageKey, setSelectedAdvantageKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploadingMap, setUploadingMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setLoading(true);
    fetch(`http://127.0.0.1:5001/api/advantages-section?lang=${lang}`)
      .then(res => {
        if (!res.ok) throw new Error("Backend not reachable");
        return res.json();
      })
      .then(data => {
        if (data.headers) {
          setHeaders({
            title: data.headers.title || "",
            subtitle: data.headers.subtitle || ""
          });
        } else {
          // Fallback to static JSON
          setHeaders({
            title: t("advantages.title", { lng: lang }) || "Our Advantages",
            subtitle: t("advantages.subtitle", { lng: lang }) || "Delivering excellence through capacity, service, and expertise"
          });
        }

        if (data.advantages && data.advantages.length > 0) {
          setAdvantages(data.advantages);
          if (!selectedAdvantageKey && data.advantages.length > 0) {
            setSelectedAdvantageKey(data.advantages[0].advantage_key);
          }
        }
      })
      .catch((err) => {
        console.error("Fetch advantages error:", err);
        // Load some defaults
        setHeaders({
          title: t("advantages.title", { lng: lang }) || "Our Advantages",
          subtitle: t("advantages.subtitle", { lng: lang }) || "Delivering excellence through capacity, service, and expertise"
        });
      })
      .finally(() => setLoading(false));
  }, [lang, t]);

  const handleHeaderChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setHeaders({ ...headers, [e.target.id]: e.target.value });
  };

  const handleAdvantageChange = (advantageKey: string, field: keyof AdvantageItem, value: string) => {
    setAdvantages(prev => prev.map(a => {
      if (a.advantage_key === advantageKey) {
        return { ...a, [field]: value };
      }
      return a;
    }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, advantageKey: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingMap(prev => ({ ...prev, [advantageKey]: true }));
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
      handleAdvantageChange(advantageKey, "image_path", uploadResult.url);
      toast({ title: "Image Uploaded", description: "Advantage image has been updated." });
    } catch (err: any) {
      console.error("Image upload failed:", err);
      toast({ variant: "destructive", title: "Upload Failed", description: err.message || "Failed to upload image to storage" });
    } finally {
      setUploadingMap(prev => ({ ...prev, [advantageKey]: false }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:5001/api/admin/advantages-section", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language_code: lang,
          headers,
          advantages
        })
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        toast({ title: "Success", description: "Advantages section updated successfully!" });
      } else {
        throw new Error(data.details || data.error || "Failed to update advantages");
      }
    } catch (error: any) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const selectedAdvantage = advantages.find(a => a.advantage_key === selectedAdvantageKey);

  return (
    <div className="max-w-6xl space-y-6 animate-fade-in font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">Haixun Advantages Editor</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-sans">Edit advantages statement, list, icons, and headers displayed on the landing page.</p>
        </div>
        <Select value={lang} onValueChange={setLang}>
          <SelectTrigger className="w-[180px] rounded-xl border-slate-200 bg-white">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en">English (US)</SelectItem>
            <SelectItem value="zh">Chinese (CN)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Section Headers Card */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans">Section Headers ({lang === 'en' ? 'English' : 'Chinese'})</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="title" className="text-xs font-semibold text-slate-600 font-sans">Section Title</Label>
                <Input id="title" value={headers.title} onChange={handleHeaderChange} placeholder="e.g. Our Advantages" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="subtitle" className="text-xs font-semibold text-slate-600 font-sans">Section Subtitle</Label>
                <Textarea id="subtitle" value={headers.subtitle} onChange={handleHeaderChange} rows={2} placeholder="e.g. Delivering excellence..." className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Advantages Editing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Advantages Left Selection List */}
          <div className="lg:col-span-4 space-y-2">
            <h3 className="text-sm font-bold text-slate-600 px-1 font-sans">Select Advantage Item</h3>
            <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
              {advantages.map(a => {
                const isSel = a.advantage_key === selectedAdvantageKey;
                return (
                  <button
                    key={a.advantage_key}
                    type="button"
                    onClick={() => setSelectedAdvantageKey(a.advantage_key)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all flex items-center justify-between ${
                      isSel 
                        ? "bg-slate-900 border-slate-900 text-white font-medium shadow-md shadow-slate-900/10" 
                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs opacity-60 font-bold uppercase tracking-wider font-sans">{a.advantage_key}</p>
                      <p className="text-sm font-semibold truncate mt-0.5 font-sans">{a.title || "Untitled Advantage"}</p>
                    </div>
                    {isSel && <Check className="w-4 h-4 text-red-500 shrink-0 ml-2" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Advantage Editor Right Form Card */}
          <div className="lg:col-span-8">
            {selectedAdvantage ? (
              <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden h-full">
                <CardHeader className="border-b border-slate-100 pb-4">
                  <CardTitle className="text-lg font-bold text-slate-800 font-sans flex items-center justify-between">
                    <span>Edit Advantage: {selectedAdvantage.title || selectedAdvantage.advantage_key}</span>
                    <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-bold uppercase tracking-wide font-sans">{selectedAdvantage.advantage_key}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-600 font-sans">Advantage Title</Label>
                      <Input 
                        value={selectedAdvantage.title} 
                        onChange={(e) => handleAdvantageChange(selectedAdvantage.advantage_key, "title", e.target.value)} 
                        placeholder="Advantage Title" 
                        className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-600 font-sans">Lucide Icon Class Name</Label>
                      <Input 
                        value={selectedAdvantage.icon_name} 
                        onChange={(e) => handleAdvantageChange(selectedAdvantage.advantage_key, "icon_name", e.target.value)} 
                        placeholder="e.g. Truck, Ship, Users, etc." 
                        className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" 
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-slate-600 font-sans">Advantage Description</Label>
                    <Textarea 
                      value={selectedAdvantage.description} 
                      onChange={(e) => handleAdvantageChange(selectedAdvantage.advantage_key, "description", e.target.value)} 
                      rows={4} 
                      placeholder="Enter a brief summary of this advantage..." 
                      className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" 
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-slate-600 font-sans">Image Resource Path / URL</Label>
                    <Input 
                      value={selectedAdvantage.image_path} 
                      onChange={(e) => handleAdvantageChange(selectedAdvantage.advantage_key, "image_path", e.target.value)} 
                      placeholder="e.g. /advantage-transportation.jpg or https://..." 
                      className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" 
                    />
                  </div>

                  {/* Image Preview & Upload Row */}
                  <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/50 flex flex-col md:flex-row items-center gap-4">
                    <div className="h-28 w-44 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                      {selectedAdvantage.image_path ? (
                        <img 
                          src={selectedAdvantage.image_path} 
                          alt="Advantage Preview" 
                          className="h-full w-full object-cover" 
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="%2394a3b8" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>';
                          }}
                        />
                      ) : (
                        <ImageIcon className="w-8 h-8 text-slate-400" />
                      )}
                    </div>
                    
                    <div className="flex-1 space-y-2 w-full text-center md:text-left">
                      <div>
                        <h4 className="text-xs font-bold text-slate-700 font-sans">Advantage Image File</h4>
                        <p className="text-[11px] text-slate-500 font-sans mt-0.5">Upload a replacement image to storage or enter a path above.</p>
                      </div>
                      <div className="relative">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, selectedAdvantage.advantage_key)}
                          id={`upload-${selectedAdvantage.advantage_key}`}
                          className="hidden"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          disabled={uploadingMap[selectedAdvantage.advantage_key]}
                          onClick={() => document.getElementById(`upload-${selectedAdvantage.advantage_key}`)?.click()}
                          className="rounded-xl border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs px-4 py-2 flex items-center gap-2 justify-center w-full md:w-auto"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          {uploadingMap[selectedAdvantage.advantage_key] ? "Uploading..." : "Upload New File"}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="h-full border border-dashed border-slate-300 bg-slate-50 rounded-2xl flex items-center justify-center p-8 text-center text-slate-400">
                <div>
                  <ImageIcon className="w-10 h-10 mx-auto opacity-30 mb-2" />
                  <p className="text-sm font-semibold">No Advantage Selected</p>
                  <p className="text-xs opacity-80 mt-1">Select an advantage item from the list on the left to begin editing details.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Global Save Button */}
        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={loading} className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl shadow-lg shadow-red-500/10 border border-red-500/20 px-10 py-5 font-semibold">
            {loading ? "Saving Advantage Changes..." : "Save All Changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}
