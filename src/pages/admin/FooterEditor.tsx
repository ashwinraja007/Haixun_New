import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "react-i18next";

export default function FooterEditor() {
  const [lang, setLang] = useState("en");
  const { t } = useTranslation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    company: "",
    description: "",
    useful_links_title: "",
    contact_us_title: "",
    rights: "",
    fax_label: "",
    office_name: "",
    office_address: "",
    office_phone: "",
    office_fax: "",
    office_email: "",
    office_country: ""
  });

  useEffect(() => {
    setLoading(true);
    fetch(`http://127.0.0.1:5001/api/footer?lang=${lang}`)
      .then(res => {
        if (!res.ok) throw new Error("Backend not reachable");
        return res.json();
      })
      .then(data => {
        if (data && !data.error && data.company) {
          setFormData({
            company: data.company || "",
            description: data.description || "",
            useful_links_title: data.useful_links_title || "",
            contact_us_title: data.contact_us_title || "",
            rights: data.rights || "",
            fax_label: data.fax_label || "",
            office_name: data.office_name || "",
            office_address: data.office_address || "",
            office_phone: data.office_phone || "",
            office_fax: data.office_fax || "",
            office_email: data.office_email || "",
            office_country: data.office_country || ""
          });
        } else {
          // Fallback to locales
          setFormData({
            company: t("footer.company", { lng: lang }) || "Haixun Global Co., Ltd",
            description: t("footer.description", { lng: lang }) || "Leveraging over 30 years of expertise in logistics.",
            useful_links_title: t("footer.usefulLinks", { lng: lang }) || "Useful Links",
            contact_us_title: t("footer.contactUs", { lng: lang }) || "Contact Us",
            rights: t("footer.rights", { lng: lang }) || "All rights reserved.",
            fax_label: t("footer.fax", { lng: lang }) || "Fax",
            office_name: t("footer.shenzhenOffice", { lng: lang }) || "Shenzhen Office",
            office_address: t("footer.shenzhenAddress", { lng: lang }) || "13C02, Block A, Zhaoxin Huijin Plaza...",
            office_phone: "+86 75582222447",
            office_fax: "+86 75582192854",
            office_email: "helen@haixun.co",
            office_country: lang === 'en' ? "China" : "中国"
          });
        }
      })
      .catch((err) => {
        console.error("Fetch footer error:", err);
        setFormData({
          company: t("footer.company", { lng: lang }) || "Haixun Global Co., Ltd",
          description: t("footer.description", { lng: lang }) || "Leveraging over 30 years of expertise in logistics.",
          useful_links_title: t("footer.usefulLinks", { lng: lang }) || "Useful Links",
          contact_us_title: t("footer.contactUs", { lng: lang }) || "Contact Us",
          rights: t("footer.rights", { lng: lang }) || "All rights reserved.",
          fax_label: t("footer.fax", { lng: lang }) || "Fax",
          office_name: t("footer.shenzhenOffice", { lng: lang }) || "Shenzhen Office",
          office_address: t("footer.shenzhenAddress", { lng: lang }) || "13C02, Block A, Zhaoxin Huijin Plaza...",
          office_phone: "+86 75582222447",
          office_fax: "+86 75582192854",
          office_email: "helen@haixun.co",
          office_country: lang === 'en' ? "China" : "中国"
        });
      })
      .finally(() => setLoading(false));
  }, [lang, t]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:5001/api/admin/footer", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language_code: lang, ...formData })
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        toast({ title: "Success", description: "Footer configuration updated successfully!" });
      } else {
        throw new Error(data.details || data.error || "Failed to update footer content");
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
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">Footer Editor</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-sans">Modify company name, footer profile, copyrights, and headquarters details shown in the website footer.</p>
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
        {/* Company profile details */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans">Company Profile</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="company" className="text-xs font-semibold text-slate-600 font-sans">Corporate Legal Entity Name</Label>
              <Input id="company" value={formData.company} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="description" className="text-xs font-semibold text-slate-600 font-sans">Footer Description Copy</Label>
              <Textarea id="description" value={formData.description} onChange={handleChange} rows={3} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
          </CardContent>
        </Card>

        {/* Section labels/headers */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans">Section Headers & Copyright</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="useful_links_title" className="text-xs font-semibold text-slate-600 font-sans">Useful Links Header</Label>
                <Input id="useful_links_title" value={formData.useful_links_title} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="contact_us_title" className="text-xs font-semibold text-slate-600 font-sans">Contact Us Header</Label>
                <Input id="contact_us_title" value={formData.contact_us_title} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="rights" className="text-xs font-semibold text-slate-600 font-sans">Copyright Note (e.g. All rights reserved)</Label>
                <Input id="rights" value={formData.rights} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="fax_label" className="text-xs font-semibold text-slate-600 font-sans">Fax Label</Label>
                <Input id="fax_label" value={formData.fax_label} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Office details */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans">Headquarters / Primary Office Details</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="office_name" className="text-xs font-semibold text-slate-600 font-sans">Office Name</Label>
                <Input id="office_name" value={formData.office_name} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="office_country" className="text-xs font-semibold text-slate-600 font-sans">Country Name</Label>
                <Input id="office_country" value={formData.office_country} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="office_phone" className="text-xs font-semibold text-slate-600 font-sans">Office Phone</Label>
                <Input id="office_phone" value={formData.office_phone} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="office_fax" className="text-xs font-semibold text-slate-600 font-sans">Office Fax</Label>
                <Input id="office_fax" value={formData.office_fax} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5 md:col-span-2">
                <Label htmlFor="office_email" className="text-xs font-semibold text-slate-600 font-sans">Office Public Email</Label>
                <Input id="office_email" value={formData.office_email} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="office_address" className="text-xs font-semibold text-slate-600 font-sans">Office Address</Label>
              <Textarea id="office_address" value={formData.office_address} onChange={handleChange} rows={3} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
          </CardContent>
        </Card>

        {/* Global Save Button */}
        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={loading} className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl shadow-lg shadow-red-500/10 border border-red-500/20 px-10 py-5 font-semibold">
            {loading ? "Saving Footer Changes..." : "Save Footer Settings"}
          </Button>
        </div>
      </form>
    </div>
  );
}
