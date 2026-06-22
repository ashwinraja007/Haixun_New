import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "react-i18next";

export default function AboutSectionEditor() {
  const [lang, setLang] = useState("en");
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    who_we_are: "",
    paragraph1: "",
    paragraph2: "",
    know_more_btn: "",
    need_help_text: "",
    phone_number: ""
  });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setLoading(true);
    fetch(`http://127.0.0.1:5001/api/about-section?lang=${lang}`)
      .then(res => {
        if (!res.ok) throw new Error("Backend not reachable");
        return res.json();
      })
      .then(data => {
        if (data && !data.error && data.who_we_are) {
          setFormData({
            who_we_are: data.who_we_are || "",
            paragraph1: data.paragraph1 || "",
            paragraph2: data.paragraph2 || "",
            know_more_btn: data.know_more_btn || "",
            need_help_text: data.need_help_text || "",
            phone_number: data.phone_number || ""
          });
        } else {
          // Fallback pulls content directly from en.json / zh.json
          setFormData({ 
            who_we_are: t("about.whoWeAre", { lng: lang }) || "", 
            paragraph1: t("about.paragraph1", { lng: lang }) || "", 
            paragraph2: t("about.paragraph2", { lng: lang }) || "", 
            know_more_btn: t("about.knowMore", { lng: lang }) || "", 
            need_help_text: t("about.needHelp", { lng: lang }) || "", 
            phone_number: "+86 75582222447" 
          });
        }
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        // If backend fails, still fallback to JSON content
        setFormData({ 
          who_we_are: t("about.whoWeAre", { lng: lang }) || "", 
          paragraph1: t("about.paragraph1", { lng: lang }) || "", 
          paragraph2: t("about.paragraph2", { lng: lang }) || "", 
          know_more_btn: t("about.knowMore", { lng: lang }) || "", 
          need_help_text: t("about.needHelp", { lng: lang }) || "", 
          phone_number: "+86 75582222447" 
        });
      })
      .finally(() => setLoading(false));
  }, [lang, t]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:5001/api/admin/about-section", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language_code: lang, ...formData })
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        toast({ title: "Success", description: "About section updated successfully!" });
      } else {
        throw new Error(data.details || data.error || "Failed to update content");
      }
    } catch (error: any) {
      toast({ variant: "destructive", title: "Error", description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  return (
    <div className="max-w-4xl space-y-6 animate-fade-in font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">Home Page Editor</h2>
          <p className="text-slate-500 text-sm mt-0.5">Edit about statements and contact information displayed on the landing page.</p>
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

      <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
        <CardHeader className="border-b border-slate-100 pb-4">
          <CardTitle className="text-lg font-bold text-slate-800">Edit About Statement ({lang === 'en' ? 'English' : 'Chinese'})</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="who_we_are" className="text-xs font-semibold text-slate-600">Overline / Section Header</Label>
                <Input id="who_we_are" value={formData.who_we_are} onChange={handleChange} placeholder="e.g. Who We Are" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone_number" className="text-xs font-semibold text-slate-600">Corporate Phone Number</Label>
                <Input id="phone_number" value={formData.phone_number} onChange={handleChange} placeholder="e.g. +86 75582222447" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="paragraph1" className="text-xs font-semibold text-slate-600">Primary Statement Paragraph</Label>
              <Textarea id="paragraph1" value={formData.paragraph1} onChange={handleChange} rows={4} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
            
            <div className="space-y-1.5">
              <Label htmlFor="paragraph2" className="text-xs font-semibold text-slate-600">Secondary Statement Paragraph</Label>
              <Textarea id="paragraph2" value={formData.paragraph2} onChange={handleChange} rows={4} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="know_more_btn" className="text-xs font-semibold text-slate-600">Primary Button Copy</Label>
                <Input id="know_more_btn" value={formData.know_more_btn} onChange={handleChange} placeholder="e.g. Know More About Us" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="need_help_text" className="text-xs font-semibold text-slate-600">Need Help Contact Copy</Label>
                <Input id="need_help_text" value={formData.need_help_text} onChange={handleChange} placeholder="e.g. Need Help?" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button type="submit" disabled={loading} className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl shadow-lg shadow-red-500/10 border border-red-500/20 px-8 py-5 font-semibold">
                {loading ? "Saving Changes..." : "Save Changes"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}