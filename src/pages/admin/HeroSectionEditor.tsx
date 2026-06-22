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
import { Upload, Image as ImageIcon, Video, Layers } from "lucide-react";

export default function HeroSectionEditor() {
  const [lang, setLang] = useState("en");
  const { t } = useTranslation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploadingMap, setUploadingMap] = useState<Record<string, boolean>>({});

  const [formData, setFormData] = useState({
    slide1_title: "",
    slide1_subtitle: "",
    slide1_image: "",
    slide2_title: "",
    slide2_subtitle: "",
    slide2_image: "",
    slide3_title: "",
    slide3_subtitle: "",
    slide3_image: "",
    video_src: "",
    video_poster: "",
    use_video: 1,
    cta_text: ""
  });

  useEffect(() => {
    setLoading(true);
    fetch(`http://127.0.0.1:5001/api/hero?lang=${lang}`)
      .then(res => {
        if (!res.ok) throw new Error("Backend not reachable");
        return res.json();
      })
      .then(data => {
        if (data && !data.error && data.slide1_title) {
          setFormData({
            slide1_title: data.slide1_title || "",
            slide1_subtitle: data.slide1_subtitle || "",
            slide1_image: data.slide1_image || "",
            slide2_title: data.slide2_title || "",
            slide2_subtitle: data.slide2_subtitle || "",
            slide2_image: data.slide2_image || "",
            slide3_title: data.slide3_title || "",
            slide3_subtitle: data.slide3_subtitle || "",
            slide3_image: data.slide3_image || "",
            video_src: data.video_src || "",
            video_poster: data.video_poster || "",
            use_video: data.use_video !== undefined ? Number(data.use_video) : 1,
            cta_text: data.cta_text || ""
          });
        } else {
          // Fallback to locales
          setFormData({
            slide1_title: t("hero.slide1.title", { lng: lang }) || "Welcome to Haixun",
            slide1_subtitle: t("hero.slide1.subtitle", { lng: lang }) || "Haixun Global Co., Ltd., headquartered in Shenzhen, China, provides end-to-end logistics solutions across sea, land, and air for global trade.",
            slide1_image: "/oceanfreight.png",
            slide2_title: t("hero.slide2.title", { lng: lang }) || "LCL Services",
            slide2_subtitle: t("hero.slide2.subtitle", { lng: lang }) || "HAIXUN operates its own consolidation services across multiple trade routes, offering flexible schedules, competitive pricing, and full cost transparency.",
            slide2_image: "/airfreight.png",
            slide3_title: t("hero.slide3.title", { lng: lang }) || "FCL Services",
            slide3_subtitle: t("hero.slide3.subtitle", { lng: lang }) || "With our own fleet of containers and strong carrier partnerships, HAIXUN delivers reliable full container load solutions with optimized cost and efficiency.",
            slide3_image: "/truck.png",
            video_src: "/Hero01.mp4",
            video_poster: "/hero-poster.jpg",
            use_video: 1,
            cta_text: t("hero.contactUs", { lng: lang }) || "Contact Us"
          });
        }
      })
      .catch((err) => {
        console.error("Fetch hero error:", err);
        setFormData({
          slide1_title: t("hero.slide1.title", { lng: lang }) || "Welcome to Haixun",
          slide1_subtitle: t("hero.slide1.subtitle", { lng: lang }) || "Haixun Global Co., Ltd., headquartered in Shenzhen, China, provides end-to-end logistics solutions across sea, land, and air for global trade.",
          slide1_image: "/oceanfreight.png",
          slide2_title: t("hero.slide2.title", { lng: lang }) || "LCL Services",
          slide2_subtitle: t("hero.slide2.subtitle", { lng: lang }) || "HAIXUN operates its own consolidation services across multiple trade routes, offering flexible schedules, competitive pricing, and full cost transparency.",
          slide2_image: "/airfreight.png",
          slide3_title: t("hero.slide3.title", { lng: lang }) || "FCL Services",
          slide3_subtitle: t("hero.slide3.subtitle", { lng: lang }) || "With our own fleet of containers and strong carrier partnerships, HAIXUN delivers reliable full container load solutions with optimized cost and efficiency.",
          slide3_image: "/truck.png",
          video_src: "/Hero01.mp4",
          video_poster: "/hero-poster.jpg",
          use_video: 1,
          cta_text: t("hero.contactUs", { lng: lang }) || "Contact Us"
        });
      })
      .finally(() => setLoading(false));
  }, [lang, t]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSelectChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: Number(value) });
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
      toast({ title: "Upload Success", description: "Background media has been successfully uploaded!" });
    } catch (err: any) {
      console.error("Upload error:", err);
      toast({ variant: "destructive", title: "Upload Failed", description: err.message || "Failed to upload file to storage" });
    } finally {
      setUploadingMap(prev => ({ ...prev, [fieldName]: false }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:5001/api/admin/hero", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language_code: lang, ...formData })
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        toast({ title: "Success", description: "Hero section content updated successfully!" });
      } else {
        throw new Error(data.details || data.error || "Failed to update hero content");
      }
    } catch (error: any) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6 animate-fade-in font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">Hero Section Editor</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-sans">Modify slide content, background image parameters, background video loops, and CTAs dynamically.</p>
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
        {/* Background mode toggle */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans flex items-center gap-2">
              <Layers className="w-5 h-5 text-red-600" /> Background Mode Config
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600 font-sans">Primary Hero Background Type</Label>
              <Select value={String(formData.use_video)} onValueChange={(val) => handleSelectChange("use_video", val)}>
                <SelectTrigger className="rounded-xl border-slate-200">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Video Loop Background</SelectItem>
                  <SelectItem value="0">Image Slideshow Background</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Slide 1 Card */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans">Slide 1 — General Welcome</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="slide1_title" className="text-xs font-semibold text-slate-600 font-sans">Slide 1 Title</Label>
              <Input id="slide1_title" value={formData.slide1_title} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="slide1_subtitle" className="text-xs font-semibold text-slate-600 font-sans">Slide 1 Subtitle Copy</Label>
              <Textarea id="slide1_subtitle" value={formData.slide1_subtitle} onChange={handleChange} rows={3} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
            <div className="space-y-1.5 pt-2">
              <Label className="text-xs font-semibold text-slate-600 font-sans">Slide 1 Background Image Path</Label>
              <div className="flex gap-3">
                <Input id="slide1_image" value={formData.slide1_image} onChange={handleChange} className="rounded-xl border-slate-200" placeholder="e.g. /oceanfreight.png" />
                <div className="relative">
                  <input type="file" accept="image/*" id="slide1_image_file" className="hidden" onChange={(e) => handleFileUpload(e, "slide1_image")} disabled={uploadingMap["slide1_image"]} />
                  <Button type="button" variant="outline" className="rounded-xl border-slate-200" onClick={() => document.getElementById("slide1_image_file")?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    {uploadingMap["slide1_image"] ? "Uploading..." : "Upload"}
                  </Button>
                </div>
              </div>
              {formData.slide1_image && (
                <div className="mt-3 flex flex-col gap-2">
                  <div className="text-xs flex items-center gap-1.5 text-slate-500">
                    <ImageIcon className="w-3.5 h-3.5" /> File Ref: {formData.slide1_image}
                  </div>
                  <div className="relative w-48 h-28 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50 flex items-center justify-center">
                    <img src={formData.slide1_image} alt="Slide 1 Preview" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Slide 2 Card */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans">Slide 2 — LCL Consolidation Services</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="slide2_title" className="text-xs font-semibold text-slate-600 font-sans">Slide 2 Title</Label>
              <Input id="slide2_title" value={formData.slide2_title} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="slide2_subtitle" className="text-xs font-semibold text-slate-600 font-sans">Slide 2 Subtitle Copy</Label>
              <Textarea id="slide2_subtitle" value={formData.slide2_subtitle} onChange={handleChange} rows={3} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
            <div className="space-y-1.5 pt-2">
              <Label className="text-xs font-semibold text-slate-600 font-sans">Slide 2 Background Image Path</Label>
              <div className="flex gap-3">
                <Input id="slide2_image" value={formData.slide2_image} onChange={handleChange} className="rounded-xl border-slate-200" placeholder="e.g. /airfreight.png" />
                <div className="relative">
                  <input type="file" accept="image/*" id="slide2_image_file" className="hidden" onChange={(e) => handleFileUpload(e, "slide2_image")} disabled={uploadingMap["slide2_image"]} />
                  <Button type="button" variant="outline" className="rounded-xl border-slate-200" onClick={() => document.getElementById("slide2_image_file")?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    {uploadingMap["slide2_image"] ? "Uploading..." : "Upload"}
                  </Button>
                </div>
              </div>
              {formData.slide2_image && (
                <div className="mt-3 flex flex-col gap-2">
                  <div className="text-xs flex items-center gap-1.5 text-slate-500">
                    <ImageIcon className="w-3.5 h-3.5" /> File Ref: {formData.slide2_image}
                  </div>
                  <div className="relative w-48 h-28 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50 flex items-center justify-center">
                    <img src={formData.slide2_image} alt="Slide 2 Preview" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Slide 3 Card */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans">Slide 3 — FCL Container Shipping</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="slide3_title" className="text-xs font-semibold text-slate-600 font-sans">Slide 3 Title</Label>
              <Input id="slide3_title" value={formData.slide3_title} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="slide3_subtitle" className="text-xs font-semibold text-slate-600 font-sans">Slide 3 Subtitle Copy</Label>
              <Textarea id="slide3_subtitle" value={formData.slide3_subtitle} onChange={handleChange} rows={3} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
            <div className="space-y-1.5 pt-2">
              <Label className="text-xs font-semibold text-slate-600 font-sans">Slide 3 Background Image Path</Label>
              <div className="flex gap-3">
                <Input id="slide3_image" value={formData.slide3_image} onChange={handleChange} className="rounded-xl border-slate-200" placeholder="e.g. /truck.png" />
                <div className="relative">
                  <input type="file" accept="image/*" id="slide3_image_file" className="hidden" onChange={(e) => handleFileUpload(e, "slide3_image")} disabled={uploadingMap["slide3_image"]} />
                  <Button type="button" variant="outline" className="rounded-xl border-slate-200" onClick={() => document.getElementById("slide3_image_file")?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    {uploadingMap["slide3_image"] ? "Uploading..." : "Upload"}
                  </Button>
                </div>
              </div>
              {formData.slide3_image && (
                <div className="mt-3 flex flex-col gap-2">
                  <div className="text-xs flex items-center gap-1.5 text-slate-500">
                    <ImageIcon className="w-3.5 h-3.5" /> File Ref: {formData.slide3_image}
                  </div>
                  <div className="relative w-48 h-28 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50 flex items-center justify-center">
                    <img src={formData.slide3_image} alt="Slide 3 Preview" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Video properties */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans flex items-center gap-2">
              <Video className="w-5 h-5 text-red-600" /> Video Background Properties
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="video_src" className="text-xs font-semibold text-slate-600 font-sans">Background Video Loop URL</Label>
              <div className="flex gap-3">
                <Input id="video_src" value={formData.video_src} onChange={handleChange} className="rounded-xl border-slate-200" placeholder="e.g. /Hero01.mp4" />
                <div className="relative">
                  <input type="file" accept="video/*" id="video_src_file" className="hidden" onChange={(e) => handleFileUpload(e, "video_src")} disabled={uploadingMap["video_src"]} />
                  <Button type="button" variant="outline" className="rounded-xl border-slate-200" onClick={() => document.getElementById("video_src_file")?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    {uploadingMap["video_src"] ? "Uploading..." : "Upload"}
                  </Button>
                </div>
              </div>
              {formData.video_src && (
                <div className="mt-3 flex flex-col gap-2">
                  <div className="relative w-48 h-28 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50 flex items-center justify-center">
                    <video src={formData.video_src} className="w-full h-full object-cover" autoPlay muted loop playsInline />
                  </div>
                </div>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="video_poster" className="text-xs font-semibold text-slate-600 font-sans">Video Background Poster Image Path (Displays before loading)</Label>
              <div className="flex gap-3">
                <Input id="video_poster" value={formData.video_poster} onChange={handleChange} className="rounded-xl border-slate-200" placeholder="e.g. /hero-poster.jpg" />
                <div className="relative">
                  <input type="file" accept="image/*" id="video_poster_file" className="hidden" onChange={(e) => handleFileUpload(e, "video_poster")} disabled={uploadingMap["video_poster"]} />
                  <Button type="button" variant="outline" className="rounded-xl border-slate-200" onClick={() => document.getElementById("video_poster_file")?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    {uploadingMap["video_poster"] ? "Uploading..." : "Upload"}
                  </Button>
                </div>
              </div>
              {formData.video_poster && (
                <div className="mt-3 flex flex-col gap-2">
                  <div className="relative w-48 h-28 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50 flex items-center justify-center">
                    <img src={formData.video_poster} alt="Poster Preview" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* CTA Button Card */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans">Call to Action (CTA)</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="cta_text" className="text-xs font-semibold text-slate-600 font-sans">Contact Button Text</Label>
              <Input id="cta_text" value={formData.cta_text} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
          </CardContent>
        </Card>

        {/* Global Save Button */}
        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={loading} className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl shadow-lg shadow-red-500/10 border border-red-500/20 px-10 py-5 font-semibold">
            {loading ? "Saving Hero Changes..." : "Save Hero Settings"}
          </Button>
        </div>
      </form>
    </div>
  );
}
