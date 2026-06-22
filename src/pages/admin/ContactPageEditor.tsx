import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "react-i18next";

export default function ContactPageEditor() {
  const [lang, setLang] = useState("en");
  const { t } = useTranslation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    send_us_mail: "",
    feel_free_to_write: "",
    logistics_desc: "",
    need_any_help: "",
    get_in_touch_with_us: "",
    have_any_question: "",
    write_us_email: "",
    headquarters: "",
    phone_number: "",
    fax_number: "",
    email_address: "",
    hq_address: "",
    submit_email: "",
    map_url: ""
  });

  useEffect(() => {
    setLoading(true);
    fetch(`http://127.0.0.1:5001/api/contact-page?lang=${lang}`)
      .then(res => {
        if (!res.ok) throw new Error("Backend not reachable");
        return res.json();
      })
      .then(data => {
        if (data && !data.error && data.send_us_mail) {
          setFormData({
            send_us_mail: data.send_us_mail || "",
            feel_free_to_write: data.feel_free_to_write || "",
            logistics_desc: data.logistics_desc || "",
            need_any_help: data.need_any_help || "",
            get_in_touch_with_us: data.get_in_touch_with_us || "",
            have_any_question: data.have_any_question || "",
            write_us_email: data.write_us_email || "",
            headquarters: data.headquarters || "",
            phone_number: data.phone_number || "",
            fax_number: data.fax_number || "",
            email_address: data.email_address || "",
            hq_address: data.hq_address || "",
            submit_email: data.submit_email || "",
            map_url: data.map_url || ""
          });
        } else {
          // Fallback to locales
          setFormData({
            send_us_mail: t("contact.sendUsMail", { lng: lang }) || "Send Us Mail",
            feel_free_to_write: t("contact.feelFreeToWrite", { lng: lang }) || "Feel Free To Write",
            logistics_desc: t("contact.logisticsDesc", { lng: lang }) || "Logistics involves efficient planning and coordination...",
            need_any_help: t("contact.needAnyHelp", { lng: lang }) || "Need Any Help?",
            get_in_touch_with_us: t("contact.getInTouchWithUs", { lng: lang }) || "Get In Touch With Us!",
            have_any_question: t("contact.haveAnyQuestion", { lng: lang }) || "Have any question?",
            write_us_email: t("contact.writeUsEmail", { lng: lang }) || "Write us email",
            headquarters: t("contact.headquarters", { lng: lang }) || "Headquarters",
            phone_number: "+86 75582222447",
            fax_number: "+86 75582192854",
            email_address: "helen@haixun.co",
            hq_address: t("footer.shenzhenAddress", { lng: lang }) || "13C02, Block A, Zhaoxin Huijin Plaza...",
            submit_email: "helen@haixun.co",
            map_url: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.9747126781313!2d114.11695999999999!3d22.54262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3403f5bf0884ff7b%3A0xda2e416692e764e2!2sZhaoxin%20Huijin%20Plaza!5e0!3m2!1sen!2sin!4v1764335462682!5m2!1sen!2sin"
          });
        }
      })
      .catch((err) => {
        console.error("Fetch contact error:", err);
        setFormData({
          send_us_mail: t("contact.sendUsMail", { lng: lang }) || "Send Us Mail",
          feel_free_to_write: t("contact.feelFreeToWrite", { lng: lang }) || "Feel Free To Write",
          logistics_desc: t("contact.logisticsDesc", { lng: lang }) || "Logistics involves efficient planning and coordination...",
          need_any_help: t("contact.needAnyHelp", { lng: lang }) || "Need Any Help?",
          get_in_touch_with_us: t("contact.getInTouchWithUs", { lng: lang }) || "Get In Touch With Us!",
          have_any_question: t("contact.haveAnyQuestion", { lng: lang }) || "Have any question?",
          write_us_email: t("contact.writeUsEmail", { lng: lang }) || "Write us email",
          headquarters: t("contact.headquarters", { lng: lang }) || "Headquarters",
          phone_number: "+86 75582222447",
          fax_number: "+86 75582192854",
          email_address: "helen@haixun.co",
          hq_address: t("footer.shenzhenAddress", { lng: lang }) || "13C02, Block A, Zhaoxin Huijin Plaza...",
          submit_email: "helen@haixun.co",
          map_url: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.9747126781313!2d114.11695999999999!3d22.54262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3403f5bf0884ff7b%3A0xda2e416692e764e2!2sZhaoxin%20Huijin%20Plaza!5e0!3m2!1sen!2sin!4v1764335462682!5m2!1sen!2sin"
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
      const response = await fetch("http://127.0.0.1:5001/api/admin/contact-page", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language_code: lang, ...formData })
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok) {
        toast({ title: "Success", description: "Contact page configuration updated successfully!" });
      } else {
        throw new Error(data.details || data.error || "Failed to update content");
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
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">Contact Page Editor</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-sans">Modify standalone Contact Page headings, description copy, headquarters details, and map embedding.</p>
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
        {/* Left Column - Mail Form Settings */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans">Mail Form Text Settings</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="send_us_mail" className="text-xs font-semibold text-slate-600 font-sans">Send Us Mail Overline</Label>
                <Input id="send_us_mail" value={formData.send_us_mail} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="feel_free_to_write" className="text-xs font-semibold text-slate-600 font-sans">Feel Free to Write Title</Label>
                <Input id="feel_free_to_write" value={formData.feel_free_to_write} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="logistics_desc" className="text-xs font-semibold text-slate-600 font-sans">Form Section Introduction / Description</Label>
              <Textarea id="logistics_desc" value={formData.logistics_desc} onChange={handleChange} rows={3} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
          </CardContent>
        </Card>

        {/* Right Column - Contact Details Info */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-100 pb-4">
            <CardTitle className="text-lg font-bold text-slate-800 font-sans">Corporate Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="need_any_help" className="text-xs font-semibold text-slate-600 font-sans">Need Help Overline</Label>
                <Input id="need_any_help" value={formData.need_any_help} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="get_in_touch_with_us" className="text-xs font-semibold text-slate-600 font-sans">Get In Touch Title</Label>
                <Input id="get_in_touch_with_us" value={formData.get_in_touch_with_us} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="have_any_question" className="text-xs font-semibold text-slate-600 font-sans">Have Any Question Label</Label>
                <Input id="have_any_question" value={formData.have_any_question} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone_number" className="text-xs font-semibold text-slate-600 font-sans">Corporate Phone Number</Label>
                <Input id="phone_number" value={formData.phone_number} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="write_us_email" className="text-xs font-semibold text-slate-600 font-sans">Write Us Email Label</Label>
                <Input id="write_us_email" value={formData.write_us_email} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email_address" className="text-xs font-semibold text-slate-600 font-sans">Public Contact Email</Label>
                <Input id="email_address" value={formData.email_address} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="headquarters" className="text-xs font-semibold text-slate-600 font-sans">Headquarters Label</Label>
                <Input id="headquarters" value={formData.headquarters} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="fax_number" className="text-xs font-semibold text-slate-600 font-sans">Fax Number</Label>
                <Input id="fax_number" value={formData.fax_number} onChange={handleChange} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="hq_address" className="text-xs font-semibold text-slate-600 font-sans">Headquarters Physical Address</Label>
              <Textarea id="hq_address" value={formData.hq_address} onChange={handleChange} rows={3} className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
            </div>
          </CardContent>
        </Card>

        {/* Form Submission Backend & Map */}
        <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden border-l-red-500 border-l-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-bold text-red-600 uppercase tracking-wider font-sans">Form Submission & Map Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="submit_email" className="text-xs font-semibold text-slate-600 font-sans">FormSubmit Email Recipient</Label>
              <Input id="submit_email" value={formData.submit_email} onChange={handleChange} placeholder="e.g. helen@haixun.co" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              <p className="text-[11px] text-slate-500 font-sans">Messages filled out by website visitors will be formatted and emailed directly to this address via FormSubmit.co.</p>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="map_url" className="text-xs font-semibold text-slate-600 font-sans">Google Map Embed URL (Iframe src)</Label>
              <Input id="map_url" value={formData.map_url} onChange={handleChange} placeholder="https://www.google.com/maps/embed?pb=..." className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
              <p className="text-[11px] text-slate-500 font-sans">This specifies the map iframe displayed on the public Contact Us page.</p>
            </div>
          </CardContent>
        </Card>

        {/* Global Save Button */}
        <div className="flex justify-end pt-2">
          <Button type="submit" disabled={loading} className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl shadow-lg shadow-red-500/10 border border-red-500/20 px-10 py-5 font-semibold">
            {loading ? "Saving Changes..." : "Save Contact Page Settings"}
          </Button>
        </div>
      </form>
    </div>
  );
}
