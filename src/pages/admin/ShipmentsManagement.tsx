
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search, Plus, Eye, Edit, Trash2, ShieldAlert } from "lucide-react";

interface Shipment {
  id: string;
  tracking_number: string;
  status: string;
  origin: string;
  destination: string;
  customer: string;
  created_at: string;
}

const ShipmentsManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  // Mock data since database tables don't exist yet
  const mockShipments: Shipment[] = [
    {
      id: "1",
      tracking_number: "GC001234",
      status: "In Transit",
      origin: "Singapore",
      destination: "Malaysia",
      customer: "ABC Corp",
      created_at: "2024-01-15"
    },
    {
      id: "2",
      tracking_number: "GC001235",
      status: "Delivered",
      origin: "India",
      destination: "Singapore",
      customer: "XYZ Ltd",
      created_at: "2024-01-14"
    },
    {
      id: "3",
      tracking_number: "GC001236",
      status: "Processing",
      origin: "Thailand",
      destination: "Indonesia",
      customer: "Global Trade Co",
      created_at: "2024-01-16"
    },
  ];

  const filteredShipments = mockShipments.filter(shipment =>
    shipment.tracking_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    shipment.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Delivered':
        return (
          <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100/50 shadow-none font-medium rounded-lg px-2.5 py-1">
            Delivered
          </Badge>
        );
      case 'In Transit':
        return (
          <Badge className="bg-rose-50 text-rose-700 border border-rose-100 hover:bg-rose-100/50 shadow-none font-medium rounded-lg px-2.5 py-1">
            In Transit
          </Badge>
        );
      case 'Processing':
        return (
          <Badge className="bg-amber-50 text-amber-700 border border-amber-100 hover:bg-amber-100/50 shadow-none font-medium rounded-lg px-2.5 py-1">
            Processing
          </Badge>
        );
      default:
        return (
          <Badge className="bg-slate-50 text-slate-700 border border-slate-100 hover:bg-slate-100/50 shadow-none font-medium rounded-lg px-2.5 py-1">
            {status}
          </Badge>
        );
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Cargo Shipments</h1>
          <p className="text-slate-500 text-sm mt-0.5">Track, edit status, and dispatch logistical cargos globally.</p>
        </div>
        <Button className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl shadow-lg shadow-red-500/10 border border-red-500/20 flex items-center gap-2">
          <Plus className="w-4.5 h-4.5" />
          <span>New Shipment</span>
        </Button>
      </div>

      <Card className="border border-slate-200/80 shadow-sm overflow-hidden bg-white rounded-2xl">
        <CardHeader className="border-b border-slate-100 pb-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="text-lg font-bold text-slate-800">Shipment Log Entries</CardTitle>
              <p className="text-xs text-slate-400 mt-0.5">Overview of active tracking codes inside the network</p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search by code or customer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10.5 rounded-xl border-slate-200/80 placeholder-slate-400 text-sm focus-visible:ring-1 focus-visible:ring-red-500 focus-visible:border-red-500"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50/75 border-b border-slate-100">
              <TableRow>
                <TableHead className="text-slate-500 font-semibold text-xs tracking-wider uppercase py-4 pl-6">Tracking Code</TableHead>
                <TableHead className="text-slate-500 font-semibold text-xs tracking-wider uppercase py-4">Client</TableHead>
                <TableHead className="text-slate-500 font-semibold text-xs tracking-wider uppercase py-4">Origin</TableHead>
                <TableHead className="text-slate-500 font-semibold text-xs tracking-wider uppercase py-4">Destination</TableHead>
                <TableHead className="text-slate-500 font-semibold text-xs tracking-wider uppercase py-4">Status</TableHead>
                <TableHead className="text-slate-500 font-semibold text-xs tracking-wider uppercase py-4">Dispatch Date</TableHead>
                <TableHead className="text-slate-500 font-semibold text-xs tracking-wider uppercase py-4 text-right pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredShipments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12 text-slate-400 text-sm">
                    No matching shipments found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredShipments.map((shipment) => (
                  <TableRow key={shipment.id} className="hover:bg-slate-50/40 border-b border-slate-100 transition-colors">
                    <TableCell className="py-4 pl-6 font-semibold text-slate-800 tracking-wider">
                      {shipment.tracking_number}
                    </TableCell>
                    <TableCell className="text-slate-600 font-medium text-sm">{shipment.customer}</TableCell>
                    <TableCell className="text-slate-500 text-sm">{shipment.origin}</TableCell>
                    <TableCell className="text-slate-500 text-sm">{shipment.destination}</TableCell>
                    <TableCell className="py-4">{getStatusBadge(shipment.status)}</TableCell>
                    <TableCell className="text-slate-500 text-sm">
                      {new Date(shipment.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                    </TableCell>
                    <TableCell className="py-4 pr-6 text-right">
                      <div className="flex justify-end gap-1.5">
                        <Button variant="ghost" size="icon" className="h-8.5 w-8.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8.5 w-8.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8.5 w-8.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ShipmentsManagement;
