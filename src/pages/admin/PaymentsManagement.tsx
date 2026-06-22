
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
import { Search, Plus, Eye, Edit, Trash2, DollarSign, Wallet, RefreshCw, AlertTriangle } from "lucide-react";

interface Payment {
  id: string;
  amount: number;
  status: string;
  payment_method: string;
  customer: string;
  invoice_number: string;
  created_at: string;
}

const PaymentsManagement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  
  // Mock data since database tables don't exist yet
  const mockPayments: Payment[] = [
    {
      id: "1",
      amount: 2500.00,
      status: "Paid",
      payment_method: "Credit Card",
      customer: "ABC Corp",
      invoice_number: "INV-001234",
      created_at: "2024-01-15"
    },
    {
      id: "2",
      amount: 1800.00,
      status: "Pending",
      payment_method: "Bank Transfer",
      customer: "XYZ Ltd",
      invoice_number: "INV-001235",
      created_at: "2024-01-14"
    },
    {
      id: "3",
      amount: 3200.00,
      status: "Overdue",
      payment_method: "Check",
      customer: "Global Trade Co",
      invoice_number: "INV-001236",
      created_at: "2024-01-10"
    },
  ];

  const filteredPayments = mockPayments.filter(payment =>
    payment.invoice_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.customer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Paid':
        return (
          <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100/50 shadow-none font-medium rounded-lg px-2.5 py-1">
            Paid
          </Badge>
        );
      case 'Pending':
        return (
          <Badge className="bg-amber-50 text-amber-700 border border-amber-100 hover:bg-amber-100/50 shadow-none font-medium rounded-lg px-2.5 py-1">
            Pending
          </Badge>
        );
      case 'Overdue':
        return (
          <Badge className="bg-rose-50 text-rose-700 border border-rose-100 hover:bg-rose-100/50 shadow-none font-medium rounded-lg px-2.5 py-1">
            Overdue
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

  const totalAmount = mockPayments.reduce((sum, payment) => sum + payment.amount, 0);
  const paidAmount = mockPayments.filter(p => p.status === 'Paid').reduce((sum, payment) => sum + payment.amount, 0);
  const pendingAmount = mockPayments.filter(p => p.status === 'Pending').reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Payments & Invoicing</h1>
          <p className="text-slate-500 text-sm mt-0.5">Manage global transaction invoices, revenue totals, and pending drafts.</p>
        </div>
        <Button className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl shadow-lg shadow-red-500/10 border border-red-500/20 flex items-center gap-2">
          <Plus className="w-4.5 h-4.5" />
          <span>Record Payment</span>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border border-slate-200/60 shadow-sm bg-white rounded-2xl hover:scale-[1.01] transition-transform">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Invoiced</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shadow-inner">
              <Wallet className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="text-2xl font-bold text-slate-800">${totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            <p className="text-xs text-slate-400 mt-2">Aggregated billing statements</p>
          </CardContent>
        </Card>

        <Card className="border border-slate-200/60 shadow-sm bg-white rounded-2xl hover:scale-[1.01] transition-transform">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Paid Revenue</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-inner">
              <DollarSign className="h-5 w-5" />
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="text-2xl font-bold text-emerald-600">${paidAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            <p className="text-xs text-slate-400 mt-2">Cleared electronic transactions</p>
          </CardContent>
        </Card>

        <Card className="border border-slate-200/60 shadow-sm bg-white rounded-2xl hover:scale-[1.01] transition-transform">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pending Deposits</CardTitle>
            <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shadow-inner">
              <RefreshCw className="h-5 w-5 animate-pulse" />
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="text-2xl font-bold text-amber-600">${pendingAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
            <p className="text-xs text-slate-400 mt-2">Awaiting banking confirmation</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-slate-200/80 shadow-sm overflow-hidden bg-white rounded-2xl">
        <CardHeader className="border-b border-slate-100 pb-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle className="text-lg font-bold text-slate-800">All Ledger Statements</CardTitle>
              <p className="text-xs text-slate-400 mt-0.5">Audits of invoices and electronic bank drafts</p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                placeholder="Search by invoice # or client..."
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
                <TableHead className="text-slate-500 font-semibold text-xs tracking-wider uppercase py-4 pl-6">Invoice Number</TableHead>
                <TableHead className="text-slate-500 font-semibold text-xs tracking-wider uppercase py-4">Client Name</TableHead>
                <TableHead className="text-slate-500 font-semibold text-xs tracking-wider uppercase py-4">Total Amount</TableHead>
                <TableHead className="text-slate-500 font-semibold text-xs tracking-wider uppercase py-4">Transfer Channel</TableHead>
                <TableHead className="text-slate-500 font-semibold text-xs tracking-wider uppercase py-4">Status</TableHead>
                <TableHead className="text-slate-500 font-semibold text-xs tracking-wider uppercase py-4">Issued Date</TableHead>
                <TableHead className="text-slate-500 font-semibold text-xs tracking-wider uppercase py-4 text-right pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPayments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12 text-slate-400 text-sm">
                    No matching invoices found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredPayments.map((payment) => (
                  <TableRow key={payment.id} className="hover:bg-slate-50/40 border-b border-slate-100 transition-colors">
                    <TableCell className="py-4 pl-6 font-semibold text-slate-800 tracking-wider">
                      {payment.invoice_number}
                    </TableCell>
                    <TableCell className="text-slate-600 font-medium text-sm">{payment.customer}</TableCell>
                    <TableCell className="font-semibold text-slate-800 text-sm">
                      ${payment.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell className="text-slate-500 text-sm">{payment.payment_method}</TableCell>
                    <TableCell className="py-4">{getStatusBadge(payment.status)}</TableCell>
                    <TableCell className="text-slate-500 text-sm">
                      {new Date(payment.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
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

export default PaymentsManagement;
