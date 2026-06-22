import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const SystemSettings = () => {
  return (
    <div className="space-y-6 animate-fade-in font-sans">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">System Configuration</h1>
        <p className="text-slate-500 text-sm mt-0.5">Configure company information, user authorization rules, automated notifications, and payment gateways.</p>
      </div>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 bg-slate-100 p-1.5 rounded-2xl max-w-3xl border border-slate-200/50 shadow-inner">
          <TabsTrigger value="general" className="rounded-xl py-2.5 text-xs font-bold text-slate-500 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm transition-all duration-150">General Configuration</TabsTrigger>
          <TabsTrigger value="security" className="rounded-xl py-2.5 text-xs font-bold text-slate-500 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm transition-all duration-150">Security Policies</TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-xl py-2.5 text-xs font-bold text-slate-500 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm transition-all duration-150">Notification Webhooks</TabsTrigger>
          <TabsTrigger value="integrations" className="rounded-xl py-2.5 text-xs font-bold text-slate-500 data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-sm transition-all duration-150">Third-Party APIs</TabsTrigger>
        </TabsList>
        
        <TabsContent value="general" className="space-y-6 mt-6">
          <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-lg font-bold text-slate-800">System Registry Info</CardTitle>
              <CardDescription className="text-slate-400 text-xs">Essential global preferences and localized attributes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="company-name" className="text-xs font-semibold text-slate-600">Registered Business Name</Label>
                  <Input id="company-name" defaultValue="HAiXUN Logistics" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="support-email" className="text-xs font-semibold text-slate-600">Operations Contact Email</Label>
                  <Input id="support-email" defaultValue="support@haixun.co" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="timezone" className="text-xs font-semibold text-slate-600">Standard System Timezone</Label>
                  <Select defaultValue="utc">
                    <SelectTrigger className="rounded-xl border-slate-200">
                      <SelectValue placeholder="Select timezone" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="utc">UTC (Coordinated Universal Time)</SelectItem>
                      <SelectItem value="est">EST (Eastern Standard Time)</SelectItem>
                      <SelectItem value="cst">CST (Central Standard Time)</SelectItem>
                      <SelectItem value="mst">MST (Mountain Standard Time)</SelectItem>
                      <SelectItem value="pst">PST (Pacific Standard Time)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="date-format" className="text-xs font-semibold text-slate-600">Default Date Presentation</Label>
                  <Select defaultValue="mdy">
                    <SelectTrigger className="rounded-xl border-slate-200">
                      <SelectValue placeholder="Select date format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mdy">MM/DD/YYYY</SelectItem>
                      <SelectItem value="dmy">DD/MM/YYYY</SelectItem>
                      <SelectItem value="ymd">YYYY/MM/DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-1.5 pt-2">
                <Label htmlFor="system-announcement" className="text-xs font-semibold text-slate-600">Global System Announcement Banner</Label>
                <Textarea 
                  id="system-announcement" 
                  placeholder="Enter a system-wide announcement message"
                  className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500 min-h-[90px]"
                  defaultValue="Scheduled system maintenance is scheduled on June 30th from 2:00 AM to 4:00 AM UTC. Database syncing might be temporarily offline."
                />
              </div>
              
              <div className="flex items-center gap-3 pt-2">
                <Switch id="show-announcement" defaultChecked />
                <Label htmlFor="show-announcement" className="text-sm text-slate-600 font-medium cursor-pointer">Activate global notification banner</Label>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-lg font-bold text-slate-800">Operational Switches</CardTitle>
              <CardDescription className="text-slate-400 text-xs">Enable or restrict high-level operations features</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-slate-100 pt-2">
              <div className="flex items-center justify-between py-4">
                <div>
                  <h4 className="font-semibold text-sm text-slate-800">Self-Registration Registry</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Let new clients register directly on the platform</p>
                </div>
                <Switch id="user-registration" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between py-4">
                <div>
                  <h4 className="font-semibold text-sm text-slate-800">Cargo Tracking Module</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Expose real-time location logs to clients</p>
                </div>
                <Switch id="shipment-tracking" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between py-4">
                <div>
                  <h4 className="font-semibold text-sm text-slate-800">Debit Gateways processing</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Process invoice receipts directly via Stripe/PayPal integrations</p>
                </div>
                <Switch id="online-payments" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between py-4">
                <div>
                  <h4 className="font-semibold text-sm text-slate-800">Customer Feedback Logs</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Display testimonial edits directly on regional homepages</p>
                </div>
                <Switch id="customer-reviews" defaultChecked />
              </div>
              
              <div className="flex items-center justify-between py-4">
                <div>
                  <h4 className="font-semibold text-sm text-slate-800">Administrator Override Lockout</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Put the system in restricted maintenance view mode</p>
                </div>
                <Switch id="maintenance-mode" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="security" className="space-y-6 mt-6">
          <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-lg font-bold text-slate-800">Client Access Auditing</CardTitle>
              <CardDescription className="text-slate-400 text-xs">Set authentication constraints and verify session policies</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="session-timeout" className="text-xs font-semibold text-slate-600">Client Idle Timeout (minutes)</Label>
                  <Input id="session-timeout" type="number" defaultValue="30" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="login-attempts" className="text-xs font-semibold text-slate-600">Maximum Authentication Attempts</Label>
                  <Input id="login-attempts" type="number" defaultValue="5" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="password-expiry" className="text-xs font-semibold text-slate-600">Password Expiration Epoch (days)</Label>
                  <Input id="password-expiry" type="number" defaultValue="90" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
                </div>
              </div>
              
              <div className="divide-y divide-slate-100 pt-2">
                <div className="flex items-center justify-between py-4">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Enforce Multi-Factor Authentication</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Force administrators to authenticate with security codes</p>
                  </div>
                  <Switch id="require-2fa" defaultChecked />
                </div>
                
                <div className="flex items-center justify-between py-4">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Password Character Validation</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Enforce capital symbols and specialized numbers on passwords</p>
                  </div>
                  <Switch id="password-complexity" defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-lg font-bold text-slate-800">External Gateway API Access</CardTitle>
              <CardDescription className="text-slate-400 text-xs">Expose programmatic access keys securely to third-party endpoints</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 pt-6">
              <div className="flex items-center justify-between pb-2">
                <div>
                  <h4 className="font-semibold text-sm text-slate-800">Allow External Endpoint Syncing</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Let external platforms request shipment tracking logs programmatically</p>
                </div>
                <Switch id="api-access" defaultChecked />
              </div>
              
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-slate-600">Active Live API Token</Label>
                <div className="flex gap-2">
                  <Input id="api-key" value="sk_live_haixun_7a8b9c0d1e2f3g4h5i6j7k8l" readOnly className="rounded-xl border-slate-200 bg-slate-50 font-mono text-xs text-slate-500 select-all" />
                  <Button variant="outline" className="rounded-xl text-xs font-semibold border-slate-200 hover:bg-slate-50">Revoke</Button>
                </div>
                <p className="text-[10px] text-slate-400">Created 15 days ago by admin@haixun.co</p>
              </div>
              
              <div className="space-y-1.5">
                <Label htmlFor="api-rate-limit" className="text-xs font-semibold text-slate-600">Rate Limiter Threshold (requests / minute)</Label>
                <Input id="api-rate-limit" type="number" defaultValue="60" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500 max-w-[200px]" />
              </div>
              
              <div className="space-y-2 pt-2">
                <Label className="text-xs font-semibold text-slate-600">CORS Allowed Domains</Label>
                <div className="flex gap-2 flex-wrap items-center">
                  <Badge className="bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-100 rounded-lg px-2.5 py-1 text-xs shadow-none">https://haixun.co</Badge>
                  <Badge className="bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-100 rounded-lg px-2.5 py-1 text-xs shadow-none">https://admin.haixun.co</Badge>
                  <Badge className="bg-red-50 text-red-700 border border-red-100 hover:bg-red-100/50 rounded-lg px-2.5 py-1 text-xs shadow-none cursor-pointer font-bold">+ Register Domain</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="notifications" className="space-y-6 mt-6">
          <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-lg font-bold text-slate-800">Email SMTP Dispatches</CardTitle>
              <CardDescription className="text-slate-400 text-xs">Configure transactional electronic mailing routes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 pt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <Label htmlFor="email-sender" className="text-xs font-semibold text-slate-600">Sender Identity Email Address</Label>
                  <Input id="email-sender" defaultValue="notifications@haixun.co" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email-reply-to" className="text-xs font-semibold text-slate-600">Reply-To Address Routing</Label>
                  <Input id="email-reply-to" defaultValue="support@haixun.co" className="rounded-xl border-slate-200 focus-visible:ring-red-500 focus-visible:border-red-500" />
                </div>
              </div>
              
              <div className="divide-y divide-slate-100 pt-2">
                <div className="flex items-center justify-between py-4">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Account Registration Dispatches</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Send a verified greeting template on client signup</p>
                  </div>
                  <Switch id="welcome-email" defaultChecked />
                </div>
                
                <div className="flex items-center justify-between py-4">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Cargo Logistics Alerts</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Dispatch notification emails when a package moves status</p>
                  </div>
                  <Switch id="shipment-emails" defaultChecked />
                </div>
                
                <div className="flex items-center justify-between py-4">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Debit Invoice Confirmations</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Automatically mail invoices as electronic PDF attachments</p>
                  </div>
                  <Switch id="payment-emails" defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-lg font-bold text-slate-800">SMS Gateway Alert System</CardTitle>
              <CardDescription className="text-slate-400 text-xs">Configure text alerts for logistical updates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 pt-6">
              <div className="flex items-center justify-between pb-2">
                <div>
                  <h4 className="font-semibold text-sm text-slate-800">Allow Cellular SMS Dispatches</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Allow system to dispatch phone numbers notification messages</p>
                </div>
                <Switch id="enable-sms" defaultChecked />
              </div>
              
              <div className="space-y-1.5">
                <Label htmlFor="sms-provider" className="text-xs font-semibold text-slate-600">SMS Gateway Integration Provider</Label>
                <Select defaultValue="twilio">
                  <SelectTrigger className="rounded-xl border-slate-200 max-w-sm">
                    <SelectValue placeholder="Select SMS provider" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="twilio">Twilio SMS</SelectItem>
                    <SelectItem value="nexmo">Nexmo/Vonage</SelectItem>
                    <SelectItem value="aws">Amazon AWS SNS</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="divide-y divide-slate-100 pt-2">
                <div className="flex items-center justify-between py-4">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Logistics Milestone Text Alerts</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Send a quick text notification on delivery arrival</p>
                  </div>
                  <Switch id="delivery-sms" defaultChecked />
                </div>
                
                <div className="flex items-center justify-between py-4">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Security Override Alerts</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Send instant messages for administrative credential overrides</p>
                  </div>
                  <Switch id="security-sms" defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="integrations" className="space-y-6 mt-6">
          <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-lg font-bold text-slate-800">Active Payment Gateways</CardTitle>
              <CardDescription className="text-slate-400 text-xs">Expose direct billing triggers to international gateways</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-slate-100 pt-2">
              <div className="flex items-center justify-between py-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center border border-red-100/50 shadow-inner">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="14" x="2" y="5" rx="2" />
                      <line x1="2" x2="22" y1="10" y2="10" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Stripe Integration</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Processes international debit/credit cards securely</p>
                  </div>
                </div>
                <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-none hover:bg-emerald-50 rounded-lg">Operational</Badge>
              </div>
              
              <div className="flex items-center justify-between py-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center border border-rose-100/50 shadow-inner">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16.5 4h5.5l-6 15h-4.5" />
                      <path d="M8 4h-5.5l6 15h4.5" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">PayPal Checkout</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Alternative electronic checking/debit process</p>
                  </div>
                </div>
                <Badge className="bg-slate-50 text-slate-500 border border-slate-200 hover:bg-slate-50 rounded-lg shadow-none font-semibold cursor-pointer">Configure Key</Badge>
              </div>
              
              <div className="flex items-center justify-between py-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-red-100/40 text-red-700 rounded-xl flex items-center justify-center border border-red-200/40 shadow-inner">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="14" x="2" y="5" rx="2" />
                      <path d="M12 9v6" />
                      <path d="M9 9v6" />
                      <path d="M15 9v6" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">Direct Wire Transfer</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Clients transfer directly into commercial IBAN addresses</p>
                  </div>
                </div>
                <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-none hover:bg-emerald-50 rounded-lg">Operational</Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border border-slate-200/80 bg-white shadow-sm rounded-2xl overflow-hidden">
            <CardHeader className="border-b border-slate-100 pb-4">
              <CardTitle className="text-lg font-bold text-slate-800">Shipping Partner Logistics APIs</CardTitle>
              <CardDescription className="text-slate-400 text-xs">Expose automated package tracking updates to international logistics hubs</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-slate-100 pt-2">
              <div className="flex items-center justify-between py-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center border border-amber-100/50 shadow-inner">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="16" height="13" x="4" y="6" rx="2" />
                      <path d="m22 8-4 2v4l4 2" />
                      <path d="m4 8 4 2v4l-4 2" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">FedEx Express Service</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Realtime updates for express international air freight</p>
                  </div>
                </div>
                <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-none hover:bg-emerald-50 rounded-lg">Connected</Badge>
              </div>
              
              <div className="flex items-center justify-between py-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center border border-amber-100/50 shadow-inner">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="16" height="10" x="4" y="7" rx="1" />
                      <path d="M20 10h-5.5a2.5 2.5 0 0 0 0 5H20" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">UPS tracking webhooks</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Realtime coordinate triggers for local road transport</p>
                  </div>
                </div>
                <Badge className="bg-slate-50 text-slate-500 border border-slate-200 hover:bg-slate-50 rounded-lg shadow-none font-semibold cursor-pointer">Register webhook</Badge>
              </div>
              
              <div className="flex items-center justify-between py-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center border border-amber-100/50 shadow-inner">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12.5 3.3C8.3 3.3 3 6.1 3 13v5.5a2.5 2.5 0 0 0 2.5 2.5h13a2.5 2.5 0 0 0 2.5-2.5V13c0-6.9-5.3-9.7-9.5-9.7Z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800">DHL Express Global routing</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Automated updates for sea cargo shipments and Customs Clearance approvals</p>
                  </div>
                </div>
                <Badge className="bg-emerald-50 text-emerald-700 border border-emerald-100 shadow-none hover:bg-emerald-50 rounded-lg">Connected</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <div className="flex justify-end gap-3 pt-4">
        <Button variant="outline" className="rounded-xl border-slate-200 hover:bg-slate-50 text-slate-600 px-5">Cancel Changes</Button>
        <Button className="bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white rounded-xl shadow-lg shadow-red-500/10 border border-red-500/20 px-6">Save Settings</Button>
      </div>
    </div>
  );
};

export default SystemSettings;
