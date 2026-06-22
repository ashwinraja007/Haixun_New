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
import { Upload, Image as ImageIcon, Info, Calendar } from "lucide-react";

export default function AboutPageEditor() {
  const [lang, setLang] = useState("en");
  const { t } = useTranslation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [uploadingMap, setUploadingMap] = useState<Record<string, boolean>>({});

  const [formData, setFormData] = useState({
    who_we_are: "",
    title: "",
    subtitle: "",
    page_paragraph1: "",
    page_paragraph2: "",
    years_number: "",
    years_of_growth: "",
    image_path: "",
    pattern_path: ""
  });

  useEffect(() => {
    setLoading(true);
    fetch(`http://127.0.0.1:5001/api/about-page?lang=${lang}`)
      .then(res => {
        if (!res.ok) throw new Error("Backend not reachable");
        return res.json();
      })
      .then(data => {
        if (data && !data.error && data.title) {
          setFormData({
            who_we_are: data.who_we_are || "",
            title: data.title || "",
            subtitle: data.subtitle || "",
            page_paragraph1: data.page_paragraph1 || "",
            page_paragraph2: data.page_paragraph2 || "",
            years_number: data.years_number || "",
            years_of_growth: data.years_of_growth || "",
            image_path: data.image_path || "",
            pattern_path: data.pattern_path || ""
          });
        } else {
          // Fallback to static properties
          setFormData({
            who_we_are: t("about.whoWeAre", { lng: lang }) || "Who We Are",
            title: t("about.title", { lng: lang }) || "About Haixun Global",
            subtitle: t("about.subtitle", { lng: lang }) || "30+ Years of Logistics Excellence",
            page_paragraph1: t("about.pageParagraph1", { lng: lang }) || "Haixun Global Shenzhen...",
            page_paragraph2: t("about.pageParagraph2", { lng: lang }) || "Established in 2019...",
            years_number: t("about.yearsNumber", { lng: lang }) || "9+",
            years_of_growth: t("about.yearsOfGrowth", { lng: lang }) || "Years of Growth",
            image_path: "/Dubai.jpg",
            pattern_path: "/map-pattern.png"
          });
        }
      })
      .catch((err) => {
        console.error("Fetch about page error:", err);
        setFormData({
          who_we_are: t("about.whoWeAre", { lng: lang }) || "Who We Are",
          title: t("about.title", { lng: lang }) || "About Haixun Global",
          subtitle: t("about.subtitle", { lng: lang }) || "30+ Years of Logistics Excellence",
          page_paragraph1: t("about.pageParagraph1", { lng: lang }) || "Haixun Global Shenzhen...",
          page_paragraph2: t("about.pageParagraph2", { lng: lang }) || "Established in 2019...",
          years_number: t("about.yearsNumber", { lng: lang }) || "9+",
          years_of_growth: t("about.yearsOfGrowth", { lng: lang }) || "Years of Growth",
          image_path: "/Dubai.jpg",
          pattern_path: "/map-pattern.png"
        });
      })
      .finally(() => setLoading(false));
  }, [lang, t]);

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
      toast({ title: "Upload Success", description: "About us media asset has been uploaded!" });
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
      const response = await fetch("http://127.0.0.1:5001/api/admin/about-page", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language_code: lang, ...formData })
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        toast({ title: "Success", description: "About Us page content updated successfully!" });
      } else {
        throw new Error(data.details || data.error || "Failed to update about us page");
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
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">About Us Page Editor</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-sans">Modify headings, description copy, years of growth stats, and layout backgrounds for the corporate About page.</p>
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
        {/* Core details card */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans flex items-center gap-2">
              <Info className="w-5 h-5 text-red-600" /> Header Section & Identity
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="who_we_are" className="text-xs font-semibold text-slate-600 font-sans">Tagline / Section Tag (e.g. Who We Are)</Label>
                <Input id="who_we_are" value={formData.who_we_are} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="title" className="text-xs font-semibold text-slate-600 font-sans">Main Heading Title</Label>
                <Input id="title" value={formData.title} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="subtitle" className="text-xs font-semibold text-slate-600 font-sans">Subheading Title</Label>
              <Input id="subtitle" value={formData.subtitle} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
          </CardContent>
        </Card>

        {/* Text descriptions card */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans">Corporate Profile Paragraphs</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="page_paragraph1" className="text-xs font-semibold text-slate-600 font-sans">Introduction / First Paragraph</Label>
              <Textarea id="page_paragraph1" value={formData.page_paragraph1} onChange={handleChange} rows={4} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="page_paragraph2" className="text-xs font-semibold text-slate-600 font-sans">Core Values / Second Paragraph</Label>
              <Textarea id="page_paragraph2" value={formData.page_paragraph2} onChange={handleChange} rows={4} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
          </CardContent>
        </Card>

        {/* Growth Stats Card */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans flex items-center gap-2">
              <Calendar className="w-5 h-5 text-red-600" /> Years of Growth Statistics Badge
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="years_number" className="text-xs font-semibold text-slate-600 font-sans">Number Text (e.g. 9+ or 30+)</Label>
                <Input id="years_number" value={formData.years_number} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="years_of_growth" className="text-xs font-semibold text-slate-600 font-sans">Stats Label Text (e.g. Years of Growth)</Label>
                <Input id="years_of_growth" value={formData.years_of_growth} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Media elements card */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans">Background Pattern & Brand Image</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-600 font-sans">Main Operations Brand Image</Label>
              <div className="flex gap-3">
                <Input id="image_path" value={formData.image_path} onChange={handleChange} className="rounded-xl border-slate-200" placeholder="e.g. /Dubai.jpg" />
                <div className="relative">
                  <input type="file" accept="image/*" id="image_path_file" className="hidden" onChange={(e) => handleFileUpload(e, "image_path")} disabled={uploadingMap["image_path"]} />
                  <Button type="button" variant="outline" className="rounded-xl border-slate-200" onClick={() => document.getElementById("image_path_file")?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    {uploadingMap["image_path"] ? "Uploading..." : "Upload"}
                  </Button>
                </div>
              </div>
              {formData.image_path && (
                <div className="mt-3 flex flex-col gap-2">
                  <div className="text-xs flex items-center gap-1.5 text-slate-500">
                    <ImageIcon className="w-3.5 h-3.5" /> File Ref: {formData.image_path}
                  </div>
                  <div className="relative w-48 h-28 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50 flex items-center justify-center">
                    <img src={formData.image_path} alt="About Us Preview" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-1.5 pt-2">
              <Label className="text-xs font-semibold text-slate-600 font-sans">Background Watermark Pattern Map</Label>
              <div className="flex gap-3">
                <Input id="pattern_path" value={formData.pattern_path} onChange={handleChange} className="rounded-xl border-slate-200" placeholder="e.g. /map-pattern.png" />
                <div className="relative">
                  <input type="file" accept="image/*" id="pattern_path_file" className="hidden" onChange={(e) => handleFileUpload(e, "pattern_path")} disabled={uploadingMap["pattern_path"]} />
                  <Button type="button" variant="outline" className="rounded-xl border-slate-200" onClick={() => document.getElementById("pattern_path_file")?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    {uploadingMap["pattern_path"] ? "Uploading..." : "Upload"}
                  </Button>
                </div>
              </div>
              {formData.pattern_path && (
                <div className="mt-3 flex flex-col gap-2">
                  <div className="text-xs flex items-center gap-1.5 text-slate-500">
                    <ImageIcon className="w-3.5 h-3.5" /> File Ref: {formData.pattern_path}
                  </div>
                  <div className="relative w-48 h-28 rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-50 flex items-center justify-center">
                    <img src={formData.pattern_path} alt="Pattern Preview" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Global Save Button */}
        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={loading} className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl shadow-lg shadow-red-500/10 border border-red-500/20 px-10 py-5 font-semibold">
            {loading ? "Saving About Us Changes..." : "Save About Us Settings"}
          </Button>
        </div>
      </form>
    </div>
  );
}
