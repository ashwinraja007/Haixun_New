import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Plus, Edit2, Trash2, Globe, RefreshCw, Code, Check, ExternalLink } from "lucide-react";

interface Country {
  id: number;
  country: string;
  company: string;
  website: string;
  priority: number;
  flag: string;
  hide_for: string | null;
  route: string | null;
}

export default function CountriesEditor() {
  const { toast } = useToast();
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSqlOpen, setIsSqlOpen] = useState(false);
  const [editingCountry, setEditingCountry] = useState<Country | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    country: "",
    company: "",
    website: "",
    priority: 10,
    flag: "",
    hide_for: "",
    route: "",
  });

  const fetchCountries = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:5001/api/countries");
      if (!response.ok) throw new Error("Failed to fetch countries from backend server");
      const data = await response.json();
      setCountries(data);
    } catch (err: any) {
      console.error("Fetch countries error:", err);
      toast({
        variant: "destructive",
        title: "Connection Error",
        description: "Could not fetch country lists from the backend server.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  const handleOpenAddDialog = () => {
    setEditingCountry(null);
    setFormData({
      country: "",
      company: "",
      website: "",
      priority: 10,
      flag: "",
      hide_for: "",
      route: "",
    });
    setIsDialogOpen(true);
  };

  const handleOpenEditDialog = (country: Country) => {
    setEditingCountry(country);
    setFormData({
      country: country.country,
      company: country.company || "",
      website: country.website || "",
      priority: country.priority,
      flag: country.flag || "",
      hide_for: country.hide_for || "",
      route: country.route || "",
    });
    setIsDialogOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: id === "priority" ? parseInt(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.country.trim()) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Country name is required",
      });
      return;
    }

    const payload = {
      ...formData,
      country: formData.country.toUpperCase().trim(),
      hide_for: formData.hide_for.trim() || null,
      route: formData.route.trim() || null,
    };

    setLoading(true);
    try {
      const url = editingCountry
        ? `http://127.0.0.1:5001/api/admin/countries/${editingCountry.id}`
        : "http://127.0.0.1:5001/api/admin/countries";
      const method = editingCountry ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const resData = await response.json();
      if (!response.ok) throw new Error(resData.error || "Failed to save country settings");

      toast({
        title: "Success",
        description: editingCountry
          ? "Country configuration updated successfully!"
          : "New country added successfully!",
      });

      setIsDialogOpen(false);
      fetchCountries();
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Error Saving",
        description: err.message || "An error occurred while saving.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this country configuration? This will remove it from the country selector navigation list.")) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`http://127.0.0.1:5001/api/admin/countries/${id}`, {
        method: "DELETE",
      });

      const resData = await response.json();
      if (!response.ok) throw new Error(resData.error || "Failed to delete country");

      toast({
        title: "Deleted",
        description: "Country removed from database successfully.",
      });
      fetchCountries();
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Delete Failed",
        description: err.message || "Could not delete the country.",
      });
    } finally {
      setLoading(false);
    }
  };

  // SQL code template for administration usage
  const sqlCode = `-- 1. Create Countries Table (Automated in server.js)
CREATE TABLE IF NOT EXISTS countries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  country VARCHAR(100) NOT NULL UNIQUE,
  company VARCHAR(100),
  website VARCHAR(255),
  priority INT DEFAULT 10,
  flag VARCHAR(255),
  hide_for VARCHAR(255),
  route VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Seed Default Country Data
INSERT INTO countries (country, company, website, priority, flag, hide_for, route)
VALUES 
('SINGAPORE', 'GGL', 'https://www.ggl.sg', 1, '/sg.svg', NULL, '/'),
('SRI LANKA', 'GC', 'https://www.globalconsol.com/sri-lanka/home', 2, '/lk.svg', NULL, NULL),
('MYANMAR', 'GC', 'https://www.globalconsol.com/myanmar/home', 3, '/mm.svg', NULL, NULL),
('PAKISTAN', 'GC', 'https://www.globalconsol.com/pakistan/home', 5, '/pk.svg', NULL, NULL),
('MALAYSIA', 'OECL', 'https://oecl.sg/malaysia', 6, '/my.svg', 'BANGLADESH', NULL),
('INDONESIA', 'OECL', 'https://oecl.sg/indonesia', 7, '/id.svg', 'BANGLADESH', NULL),
('THAILAND', 'OECL', 'https://oecl.sg/thailand', 8, '/th.svg', 'BANGLADESH', NULL),
('INDIA', 'GGL', 'https://gglindia.com', 8, '/in.svg', NULL, NULL),
('AUSTRALIA', 'GGL', 'https://www.gglaustralia.com/', 10, '/au.svg', NULL, NULL),
('QATAR', 'ONE GLOBAL', 'https://oneglobalqatar.com/', 11, '/qa.svg', NULL, NULL),
('USA', 'GGL', 'https://gglusa.us/', 14, '/us.svg', 'MYANMAR', NULL),
('UK', 'GGL', 'https://www.ggl.sg/uk', 15, '/gb.svg', NULL, NULL);

-- 3. Operations
-- Add country
INSERT INTO countries (country, company, website, priority, flag, hide_for, route) VALUES ('CANADA', 'GGL', 'https://gglcanada.ca', 16, '/ca.svg', NULL, NULL);
-- Update country
UPDATE countries SET company = 'GGL NEW', website = 'https://ggl.sg' WHERE id = 1;
-- Delete country
DELETE FROM countries WHERE id = 13;`;

  return (
    <div className="max-w-6xl space-y-6 animate-fade-in font-sans">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 font-sans">Switch Country configuration</h2>
          <p className="text-slate-500 text-sm mt-0.5 font-sans">
            Add, update, or remove countries and routing destinations displayed in the website header country selector.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="rounded-xl border-slate-200 bg-white flex items-center gap-2"
            onClick={() => setIsSqlOpen(!isSqlOpen)}
          >
            <Code className="w-4 h-4" />
            {isSqlOpen ? "Hide SQL Panel" : "View SQL Reference"}
          </Button>
          <Button
            onClick={handleOpenAddDialog}
            className="bg-red-600 text-white hover:bg-red-700 rounded-xl flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Country
          </Button>
        </div>
      </div>

      {/* SQL panel section */}
      {isSqlOpen && (
        <Card className="border border-slate-200 bg-slate-950 text-slate-200 shadow-sm rounded-2xl overflow-hidden">
          <CardHeader className="border-b border-slate-800 pb-3 bg-slate-900">
            <CardTitle className="text-sm font-bold flex items-center gap-2 text-slate-300">
              <Code className="w-4 h-4 text-red-500" />
              SQL Administration Commands
            </CardTitle>
            <CardDescription className="text-slate-400 text-xs">
              Execute these SQL statements inside Hostinger remote mysql or local DB management client if required.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <pre className="text-xs bg-slate-900 p-4 rounded-xl overflow-x-auto font-mono text-emerald-400 max-h-[300px]">
              {sqlCode}
            </pre>
          </CardContent>
        </Card>
      )}

      {/* Countries Table */}
      <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
        <CardHeader className="border-b border-slate-100 flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-bold text-slate-800 font-sans flex items-center gap-2">
            <Globe className="w-5 h-5 text-red-500" />
            Active Regional Branches
          </CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={fetchCountries}
            className="text-slate-500 hover:text-slate-800"
            disabled={loading}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </Button>
        </CardHeader>
        <CardContent className="p-0">
          {loading && countries.length === 0 ? (
            <div className="p-8 text-center text-slate-500">Loading countries...</div>
          ) : countries.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              No country configurations found. Click "Add Country" to register one.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-slate-50">
                  <TableRow>
                    <TableHead className="w-[80px] font-bold text-slate-700">Flag</TableHead>
                    <TableHead className="font-bold text-slate-700">Country</TableHead>
                    <TableHead className="font-bold text-slate-700">Company</TableHead>
                    <TableHead className="font-bold text-slate-700">Priority</TableHead>
                    <TableHead className="font-bold text-slate-700">Website URL</TableHead>
                    <TableHead className="font-bold text-slate-700">Route Prefix</TableHead>
                    <TableHead className="font-bold text-slate-700">Hide for Location</TableHead>
                    <TableHead className="text-right font-bold text-slate-700 pr-6">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {countries.map((country) => (
                    <TableRow key={country.id} className="hover:bg-slate-50/50">
                      <TableCell className="py-3">
                        <div className="w-8 h-8 rounded-sm bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden">
                          {country.flag ? (
                            <img
                              src={country.flag}
                              alt={`${country.country} flag`}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = "/placeholder.svg";
                              }}
                            />
                          ) : (
                            <Globe className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold text-slate-900">{country.country}</TableCell>
                      <TableCell className="text-slate-600">{country.company}</TableCell>
                      <TableCell className="text-slate-600 font-mono">{country.priority}</TableCell>
                      <TableCell className="text-slate-600 max-w-[200px] truncate">
                        <a
                          href={country.website}
                          target="_blank"
                          rel="noreferrer"
                          className="text-red-600 hover:underline flex items-center gap-1 inline-flex"
                        >
                          {country.website}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </TableCell>
                      <TableCell className="text-slate-600 font-mono">
                        {country.route ? (
                          <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-xs">
                            {country.route}
                          </span>
                        ) : (
                          <span className="text-slate-400 text-xs">External Only</span>
                        )}
                      </TableCell>
                      <TableCell className="text-slate-600">
                        {country.hide_for ? (
                          <span className="bg-red-50 text-red-700 px-2 py-0.5 rounded text-xs">
                            {country.hide_for}
                          </span>
                        ) : (
                          <span className="text-slate-400 text-xs">-</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right pr-6 py-3">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg"
                            onClick={() => handleOpenEditDialog(country)}
                          >
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-red-600 hover:text-red-755 hover:bg-red-50 rounded-lg"
                            onClick={() => handleDelete(country.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add / Edit Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[550px] rounded-2xl bg-white border border-slate-200">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle className="text-lg font-bold text-slate-800 font-sans">
                {editingCountry ? `Modify Country: ${editingCountry.country}` : "Add New Country Branch"}
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500 font-sans">
                Fill in the details for the regional branch. These settings are updated dynamically on the frontend.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="country" className="text-xs font-semibold text-slate-600">
                    Country Name
                  </Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    placeholder="e.g. SINGAPORE"
                    className="rounded-xl border-slate-200 focus-visible:ring-red-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="company" className="text-xs font-semibold text-slate-600">
                    Company Name Code
                  </Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="e.g. GGL, OECL, GC"
                    className="rounded-xl border-slate-200 focus-visible:ring-red-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="website" className="text-xs font-semibold text-slate-600">
                  Website / Contact Landing URL
                </Label>
                <Input
                  id="website"
                  type="url"
                  value={formData.website}
                  onChange={handleInputChange}
                  placeholder="https://example.com"
                  className="rounded-xl border-slate-200 focus-visible:ring-red-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="flag" className="text-xs font-semibold text-slate-600">
                    Flag Image SVG (Relative Path)
                  </Label>
                  <Input
                    id="flag"
                    value={formData.flag}
                    onChange={handleInputChange}
                    placeholder="e.g. /sg.svg"
                    className="rounded-xl border-slate-200 focus-visible:ring-red-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="priority" className="text-xs font-semibold text-slate-600">
                    Display Priority Index
                  </Label>
                  <Input
                    id="priority"
                    type="number"
                    value={formData.priority}
                    onChange={handleInputChange}
                    placeholder="e.g. 10"
                    className="rounded-xl border-slate-200 focus-visible:ring-red-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="route" className="text-xs font-semibold text-slate-600">
                    Internal Route Prefix
                  </Label>
                  <Input
                    id="route"
                    value={formData.route}
                    onChange={handleInputChange}
                    placeholder="e.g. / or /myanmar/home"
                    className="rounded-xl border-slate-200 focus-visible:ring-red-500"
                  />
                  <p className="text-[10px] text-slate-400">Keep blank to open website directly in a new tab</p>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="hide_for" className="text-xs font-semibold text-slate-600">
                    Hide for Location (Optional)
                  </Label>
                  <Input
                    id="hide_for"
                    value={formData.hide_for}
                    onChange={handleInputChange}
                    placeholder="e.g. BANGLADESH"
                    className="rounded-xl border-slate-200 focus-visible:ring-red-500"
                  />
                  <p className="text-[10px] text-slate-400">Hide when visitor is at specified country path</p>
                </div>
              </div>
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                className="rounded-xl border-slate-200"
                onClick={() => setIsDialogOpen(false)}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white rounded-xl"
                disabled={loading}
              >
                {loading ? "Saving..." : "Save Settings"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
