import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "react-i18next";
import { supabase } from "@/integrations/supabase/client";
import { Upload, Image as ImageIcon, Sliders, Briefcase, FileText } from "lucide-react";

interface ServiceOption {
  key: string;
  name: string;
}

const serviceOptions: ServiceOption[] = [
  { key: "lcl", name: "LCL Services" },
  { key: "fcl", name: "FCL Services" },
  { key: "warehousing", name: "Warehouse Management" },
  { key: "project-cargo", name: "Project Logistics" },
  { key: "air-freight", name: "Air Shipments" },
  { key: "customs-clearance", name: "Customs Declaration & Inspection" },
  { key: "import", name: "Import" },
  { key: "consolidation", name: "LCL Consolidation" },
  { key: "oog-shipments", name: "OOG Shipments - Inter Island Movements" }
];

export default function ServiceDetailsEditor() {
  const { serviceKey } = useParams();
  const navigate = useNavigate();
  const [lang, setLang] = useState("en");
  const [selectedService, setSelectedService] = useState(serviceKey || "lcl");
  const { t } = useTranslation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploadingMap, setUploadingMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (serviceKey && serviceKey !== selectedService) {
      setSelectedService(serviceKey);
    }
  }, [serviceKey, selectedService]);

  const handleServiceChange = (newKey: string) => {
    setSelectedService(newKey);
    navigate(`/admin/service-details/${newKey}`);
  };

  const [formData, setFormData] = useState({
    hero_image: "",
    hero_title: "",
    hero_tagline: "",
    main_image: "",
    description_title: "",
    content1: "",
    content2: "",
    content3: ""
  });

  useEffect(() => {
    setLoading(true);
    fetch(`http://127.0.0.1:5001/api/service-details?service_key=${selectedService}&lang=${lang}`)
      .then(res => {
        if (!res.ok) throw new Error("Backend not reachable");
        return res.json();
      })
      .then(data => {
        if (data && !data.error) {
          setFormData({
            hero_image: data.hero_image || "",
            hero_title: data.hero_title || "",
            hero_tagline: data.hero_tagline || "",
            main_image: data.main_image || "",
            description_title: data.description_title || "",
            content1: data.content1 || "",
            content2: data.content2 || "",
            content3: data.content3 || ""
          });
        } else {
          // Empty Fallbacks
          setFormData({
            hero_image: "/servicepagehero.jpg",
            hero_title: "",
            hero_tagline: "",
            main_image: "",
            description_title: "Service Description",
            content1: "",
            content2: "",
            content3: ""
          });
        }
      })
      .catch((err) => {
        console.error("Fetch service details error:", err);
        setFormData({
          hero_image: "/servicepagehero.jpg",
          hero_title: "",
          hero_tagline: "",
          main_image: "",
          description_title: "Service Description",
          content1: "",
          content2: "",
          content3: ""
        });
      })
      .finally(() => setLoading(false));
  }, [lang, selectedService]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingMap(prev => ({ ...prev, [fieldName]: true }));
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
      setFormData(prev => ({ ...prev, [fieldName]: uploadResult.url }));
      toast({ title: "Upload Success", description: "Service page media asset has been uploaded!" });
    } catch (err: any) {
      console.error("Upload error:", err);
      toast({ variant: "destructive", title: "Upload Failed", description: err.message || "Failed to upload file" });
    } finally {
      setUploadingMap(prev => ({ ...prev, [fieldName]: false }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:5001/api/admin/service-details", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          service_key: selectedService, 
          language_code: lang, 
          ...formData 
        })
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        toast({ title: "Success", description: "Service detail content updated successfully!" });
      } else {
        throw new Error(data.details || data.error || "Failed to update service details");
      }
    } catch (error: any) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6 animate-fade-in font-sans">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">Service Pages Editor</h2>
          <p className="text-slate-500 text-sm font-sans">Customize individual service details, taglines, layout banners, and descriptions dynamically.</p>
        </div>
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex flex-col gap-1">
            <Label className="text-[10px] uppercase font-bold text-slate-400">Select Service Page</Label>
            <Select value={selectedService} onValueChange={handleServiceChange}>
              <SelectTrigger className="w-[200px] rounded-xl border-slate-200 bg-slate-50 font-medium">
                <SelectValue placeholder="Select Service" />
              </SelectTrigger>
              <SelectContent>
                {serviceOptions.map(opt => (
                  <SelectItem key={opt.key} value={opt.key}>{opt.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-1">
            <Label className="text-[10px] uppercase font-bold text-slate-400">Select Language</Label>
            <Select value={lang} onValueChange={setLang}>
              <SelectTrigger className="w-[140px] rounded-xl border-slate-200 bg-slate-50 font-medium">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English (US)</SelectItem>
                <SelectItem value="zh">Chinese (CN)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Hero header */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans flex items-center gap-2">
              <Sliders className="w-5 h-5 text-red-600" /> Header & Hero Banner Config
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="hero_title" className="text-xs font-semibold text-slate-600 font-sans">Hero Section Title</Label>
                <Input id="hero_title" value={formData.hero_title} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500" placeholder="e.g. LCL Ocean Cargo Services" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-600 font-sans">Hero Background Image</Label>
                <div className="flex gap-3">
                  <Input id="hero_image" value={formData.hero_image} onChange={handleChange} className="rounded-xl border-slate-200" placeholder="/servicepagehero.jpg" />
                  <div className="relative">
                    <input type="file" accept="image/*" id="hero_image_file" className="hidden" onChange={(e) => handleFileUpload(e, "hero_image")} disabled={uploadingMap["hero_image"]} />
                    <Button type="button" variant="outline" className="rounded-xl border-slate-200" onClick={() => document.getElementById("hero_image_file")?.click()}>
                      <Upload className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="hero_tagline" className="text-xs font-semibold text-slate-600 font-sans">Hero Tagline / Summary text</Label>
              <Textarea id="hero_tagline" value={formData.hero_tagline} onChange={handleChange} rows={2} className="rounded-xl border-slate-200 focus-visible:ring-red-500" placeholder="Brief tagline that displays centered under the header." />
            </div>
          </CardContent>
        </Card>

        {/* Detailed page body */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-red-600" /> Inner Content Page Description
            </CardTitle>
            <div className="text-[11px] text-slate-500 bg-slate-50 border border-slate-200 px-3 py-1 rounded-lg">
              💡 Use <code>**text**</code> or <code>&lt;b&gt;text&lt;/b&gt;</code> to make text bold.
            </div>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="description_title" className="text-xs font-semibold text-slate-600 font-sans">Description Section Title</Label>
                <Input id="description_title" value={formData.description_title} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500" placeholder="e.g. Service Description" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-600 font-sans">Main Content Image</Label>
                <div className="flex gap-3">
                  <Input id="main_image" value={formData.main_image} onChange={handleChange} className="rounded-xl border-slate-200" placeholder="e.g. /lcl1.JPG" />
                  <div className="relative">
                    <input type="file" accept="image/*" id="main_image_file" className="hidden" onChange={(e) => handleFileUpload(e, "main_image")} disabled={uploadingMap["main_image"]} />
                    <Button type="button" variant="outline" className="rounded-xl border-slate-200" onClick={() => document.getElementById("main_image_file")?.click()}>
                      <Upload className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {formData.main_image && (
              <div className="relative w-48 h-28 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50 flex items-center justify-center">
                <img src={formData.main_image} alt="Content Preview" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
              </div>
            )}

            <div className="space-y-4 pt-2">
              <div className="space-y-1.5">
                <Label htmlFor="content1" className="text-xs font-semibold text-slate-600 font-sans flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-slate-400" /> Description Paragraph 1 *
                </Label>
                <Textarea id="content1" value={formData.content1} onChange={handleChange} rows={3} className="rounded-xl border-slate-200 focus-visible:ring-red-500" placeholder="First paragraph explaining the service..." />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="content2" className="text-xs font-semibold text-slate-600 font-sans flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-slate-400" /> Description Paragraph 2
                </Label>
                <Textarea id="content2" value={formData.content2} onChange={handleChange} rows={3} className="rounded-xl border-slate-200 focus-visible:ring-red-500" placeholder="Second paragraph detailing operations, fleets, or partners..." />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="content3" className="text-xs font-semibold text-slate-600 font-sans flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-slate-400" /> Description Paragraph 3
                </Label>
                <Textarea id="content3" value={formData.content3} onChange={handleChange} rows={3} className="rounded-xl border-slate-200 focus-visible:ring-red-500" placeholder="Third paragraph covering customs, logistics benefits, or summaries..." />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Global Save Button */}
        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={loading} className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl shadow-lg shadow-red-500/10 border border-red-500/20 px-10 py-5 font-semibold">
            {loading ? "Saving Service Detail Page..." : "Save Service Page Settings"}
          </Button>
        </div>
      </form>
    </div>
  );
}
