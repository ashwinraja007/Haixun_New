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

interface ServiceItem {
  id?: number;
  service_key: string;
  language_code: string;
  title: string;
  description: string;
  image_path: string;
  link_path: string;
  icon_name: string;
}

interface SectionHeaders {
  overline: string;
  title: string;
  subtitle: string;
  read_more_text: string;
}

export default function ServicesSectionEditor() {
  const [lang, setLang] = useState("en");
  const { t } = useTranslation();
  const { toast } = useToast();
  
  const [headers, setHeaders] = useState<SectionHeaders>({
    overline: "",
    title: "",
    subtitle: "",
    read_more_text: ""
  });
  
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [selectedServiceKey, setSelectedServiceKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploadingMap, setUploadingMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setLoading(true);
    fetch(`http://127.0.0.1:5001/api/services-section?lang=${lang}`)
      .then(res => {
        if (!res.ok) throw new Error("Backend not reachable");
        return res.json();
      })
      .then(data => {
        if (data.headers) {
          setHeaders({
            overline: data.headers.overline || "",
            title: data.headers.title || "",
            subtitle: data.headers.subtitle || "",
            read_more_text: data.headers.read_more_text || ""
          });
        } else {
          // Fallback to static JSON
          setHeaders({
            overline: t("services.overline", { lng: lang }) || "What We Do",
            title: t("services.title", { lng: lang }) || "Our Services",
            subtitle: t("services.subtitle", { lng: lang }) || "Comprehensive logistics solutions tailored to your needs",
            read_more_text: t("services.readMore", { lng: lang }) || "Read More"
          });
        }

        if (data.services && data.services.length > 0) {
          setServices(data.services);
          if (!selectedServiceKey && data.services.length > 0) {
            setSelectedServiceKey(data.services[0].service_key);
          }
        }
      })
      .catch((err) => {
        console.error("Fetch services error:", err);
        // Load some defaults
        setHeaders({
          overline: t("services.overline", { lng: lang }) || "What We Do",
          title: t("services.title", { lng: lang }) || "Our Services",
          subtitle: t("services.subtitle", { lng: lang }) || "Comprehensive logistics solutions tailored to your needs",
          read_more_text: t("services.readMore", { lng: lang }) || "Read More"
        });
      })
      .finally(() => setLoading(false));
  }, [lang, t]);

  const handleHeaderChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setHeaders({ ...headers, [e.target.id]: e.target.value });
  };

  const handleServiceChange = (serviceKey: string, field: keyof ServiceItem, value: string) => {
    setServices(prev => prev.map(s => {
      if (s.service_key === serviceKey) {
        return { ...s, [field]: value };
      }
      return s;
    }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, serviceKey: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingMap(prev => ({ ...prev, [serviceKey]: true }));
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
      handleServiceChange(serviceKey, "image_path", uploadResult.url);
      toast({ title: "Image Uploaded", description: "Service image has been updated." });
    } catch (err: any) {
      console.error("Image upload failed:", err);
      toast({ variant: "destructive", title: "Upload Failed", description: err.message || "Failed to upload image to storage" });
    } finally {
      setUploadingMap(prev => ({ ...prev, [serviceKey]: false }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:5001/api/admin/services-section", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language_code: lang,
          headers,
          services
        })
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        toast({ title: "Success", description: "Services section updated successfully!" });
      } else {
        throw new Error(data.details || data.error || "Failed to update services");
      }
    } catch (error: any) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const selectedService = services.find(s => s.service_key === selectedServiceKey);

  return (
    <div className="max-w-6xl space-y-6 animate-fade-in font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">Haixun Services Editor</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-sans">Edit services list, icons, images, and headers displayed on the landing page.</p>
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="overline" className="text-xs font-semibold text-slate-600 font-sans">Overline / Small Title</Label>
                <Input id="overline" value={headers.overline} onChange={handleHeaderChange} placeholder="e.g. What We Do" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="title" className="text-xs font-semibold text-slate-600 font-sans">Section Title</Label>
                <Input id="title" value={headers.title} onChange={handleHeaderChange} placeholder="e.g. Our Services" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5 md:col-span-2">
                <Label htmlFor="subtitle" className="text-xs font-semibold text-slate-600 font-sans">Section Subtitle</Label>
                <Textarea id="subtitle" value={headers.subtitle} onChange={handleHeaderChange} rows={2} placeholder="e.g. Comprehensive logistics solutions..." className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="read_more_text" className="text-xs font-semibold text-slate-600 font-sans">Read More Button Label</Label>
                <Input id="read_more_text" value={headers.read_more_text} onChange={handleHeaderChange} placeholder="e.g. Read More" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Services Editing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Services Left Selection List */}
          <div className="lg:col-span-4 space-y-2">
            <h3 className="text-sm font-bold text-slate-600 px-1 font-sans">Select Service Item</h3>
            <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
              {services.map(s => {
                const isSel = s.service_key === selectedServiceKey;
                return (
                  <button
                    key={s.service_key}
                    type="button"
                    onClick={() => setSelectedServiceKey(s.service_key)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all flex items-center justify-between ${
                      isSel 
                        ? "bg-slate-900 border-slate-900 text-white font-medium shadow-md shadow-slate-900/10" 
                        : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs opacity-60 font-bold uppercase tracking-wider font-sans">{s.service_key}</p>
                      <p className="text-sm font-semibold truncate mt-0.5 font-sans">{s.title || "Untitled Service"}</p>
                    </div>
                    {isSel && <Check className="w-4 h-4 text-red-500 shrink-0 ml-2" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Service Editor Right Form Card */}
          <div className="lg:col-span-8">
            {selectedService ? (
              <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden h-full">
                <CardHeader className="border-b border-slate-100 pb-4">
                  <CardTitle className="text-lg font-bold text-slate-800 font-sans flex items-center justify-between">
                    <span>Edit Service: {selectedService.title || selectedService.service_key}</span>
                    <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full font-bold uppercase tracking-wide font-sans">{selectedService.service_key}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-600 font-sans">Service Title</Label>
                      <Input 
                        value={selectedService.title} 
                        onChange={(e) => handleServiceChange(selectedService.service_key, "title", e.target.value)} 
                        placeholder="Service Title" 
                        className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-600 font-sans">Lucide Icon Class Name</Label>
                      <Input 
                        value={selectedService.icon_name} 
                        onChange={(e) => handleServiceChange(selectedService.service_key, "icon_name", e.target.value)} 
                        placeholder="e.g. Boxes, Ship, Plane, etc." 
                        className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" 
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-slate-600 font-sans">Service Short Description</Label>
                    <Textarea 
                      value={selectedService.description} 
                      onChange={(e) => handleServiceChange(selectedService.service_key, "description", e.target.value)} 
                      rows={3} 
                      placeholder="Enter a brief summary of this service..." 
                      className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" 
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-600 font-sans">Details Link Route</Label>
                      <Input 
                        value={selectedService.link_path} 
                        onChange={(e) => handleServiceChange(selectedService.service_key, "link_path", e.target.value)} 
                        placeholder="e.g. /services/lcl" 
                        className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" 
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-600 font-sans">Image Resource Path / URL</Label>
                      <Input 
                        value={selectedService.image_path} 
                        onChange={(e) => handleServiceChange(selectedService.service_key, "image_path", e.target.value)} 
                        placeholder="e.g. /fcp.jpg or https://..." 
                        className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" 
                      />
                    </div>
                  </div>

                  {/* Image Preview & Upload Row */}
                  <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/50 flex flex-col md:flex-row items-center gap-4">
                    <div className="h-28 w-44 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                      {selectedService.image_path ? (
                        <img 
                          src={selectedService.image_path} 
                          alt="Service Preview" 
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
                        <h4 className="text-xs font-bold text-slate-700 font-sans">Service Image File</h4>
                        <p className="text-[11px] text-slate-500 font-sans mt-0.5">Upload a replacement image to storage or enter a path above.</p>
                      </div>
                      <div className="relative">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFileUpload(e, selectedService.service_key)}
                          id={`upload-${selectedService.service_key}`}
                          className="hidden"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          disabled={uploadingMap[selectedService.service_key]}
                          onClick={() => document.getElementById(`upload-${selectedService.service_key}`)?.click()}
                          className="rounded-xl border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs px-4 py-2 flex items-center gap-2 justify-center w-full md:w-auto"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          {uploadingMap[selectedService.service_key] ? "Uploading..." : "Upload New File"}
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
                  <p className="text-sm font-semibold">No Service Selected</p>
                  <p className="text-xs opacity-80 mt-1">Select a service item from the list on the left to begin editing details.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Global Save Button */}
        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={loading} className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl shadow-lg shadow-red-500/10 border border-red-500/20 px-10 py-5 font-semibold">
            {loading ? "Saving Service Changes..." : "Save All Changes"}
          </Button>
        </div>
      </form>
    </div>
  );
}
