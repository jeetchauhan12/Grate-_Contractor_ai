/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Lead } from '../types';
import { 
  Users, CheckCircle2, PhoneCall, Trash2, CalendarClock, Download, 
  HelpCircle, ChevronDown, ChevronUp, BarChart2, ShieldCheck, Mail
} from 'lucide-react';

interface AdminLeadsDeskProps {
  leads: Lead[];
  onUpdateStatus: (leadId: string, status: Lead['status']) => void;
  onDeleteLead: (leadId: string) => void;
}

export default function AdminLeadsDesk({ leads, onUpdateStatus, onDeleteLead }: AdminLeadsDeskProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  
  // Calculate analytics
  const totalLeads = leads.length;
  const newLeads = leads.filter(l => l.status === 'new').length;
  const contactedLeads = leads.filter(l => l.status === 'contacted').length;
  const scheduledLeads = leads.filter(l => l.status === 'scheduled').length;

  const getEstimatedValue = (budgetStr: string) => {
    if (budgetStr.includes('300,000')) return 300000;
    if (budgetStr.includes('150,000')) return 225000;
    if (budgetStr.includes('75,050') || budgetStr.includes('75,000')) return 110000;
    if (budgetStr.includes('35,000')) return 55000;
    if (budgetStr.includes('15,000')) return 25000;
    return 10000;
  };

  const pipelineValue = leads.reduce((sum, lead) => sum + getEstimatedValue(lead.projectBudget), 0);

  const filteredLeads = filterStatus === 'All'
    ? leads
    : leads.filter(l => l.status === filterStatus);

  const handleExportCSV = () => {
    if (leads.length === 0) return;
    const headers = ['Lead ID', 'Full Name', 'Phone', 'Email', 'Service Required', 'Budget Scope', 'Message / Target', 'Status', 'Submitted At'];
    const rows = leads.map(l => [
      l.id,
      `"${l.fullName.replace(/"/g, '""')}"`,
      l.phone,
      l.email,
      `"${l.serviceRequired}"`,
      `"${l.projectBudget}"`,
      `"${(l.message || '').replace(/"/g, '""')}"`,
      l.status.toUpperCase(),
      l.createdAt
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `contractor_leads_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="admin-crm-portal" className="w-full bg-[#1E293B] border border-white/10 shadow-xl rounded-sm overflow-hidden mt-12">
      {/* Header Panel */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="px-6 py-4 bg-slate-950 flex items-center justify-between cursor-pointer group hover:bg-slate-950/80 transition"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <div>
            <h4 className="text-white font-bold text-sm tracking-wide flex items-center gap-1.5 uppercase font-mono">
              <ShieldCheck className="w-4 h-4 text-[#F97316]" />
              <span>In-House Leads CRM Portal</span>
            </h4>
            <p className="text-slate-400 text-xs mt-0.5">
              Secure in-browser Local Storage database monitoring real-time conversion leads.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex bg-slate-900 border border-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-sm font-mono font-medium">
            Leads Queued: {totalLeads}
          </span>
          <span className="p-1 text-slate-400 group-hover:text-white transition">
            {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </span>
        </div>
      </div>

      {isOpen && (
        <div className="p-4 md:p-6 border-t border-white/10 animate-fade-in text-left">
          
          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-slate-950 p-4 rounded-sm border border-white/5">
              <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">Est. Pipeline Value</span>
              <span id="crm-stat-value" className="text-xl md:text-2xl font-black text-[#22C55E] font-mono mt-1 block">
                ${pipelineValue.toLocaleString()}
              </span>
            </div>

            <div className="bg-slate-950 p-4 rounded-sm border border-white/5">
              <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">Action Required</span>
              <span id="crm-stat-new" className="text-xl md:text-2xl font-black text-[#F97316] font-mono mt-1 block">
                {newLeads} <span className="text-xs text-slate-400 font-normal">New Leads</span>
              </span>
            </div>

            <div className="bg-slate-950 p-4 rounded-sm border border-white/5">
              <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">Follow Up Phase</span>
              <span id="crm-stat-ongoing" className="text-xl md:text-2xl font-black text-blue-400 font-mono mt-1 block">
                {contactedLeads} <span className="text-xs text-slate-400 font-normal">Contacted</span>
              </span>
            </div>

            <div className="bg-slate-950 p-4 rounded-sm border border-white/5">
              <span className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider block">Scheduled Audits</span>
              <span id="crm-stat-inspections" className="text-xl md:text-2xl font-black text-purple-400 font-mono mt-1 block">
                {scheduledLeads} <span className="text-xs text-slate-400 font-normal">Inspections</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-4">
            {/* Lead Filters */}
            <div className="flex flex-wrap items-center gap-1.5">
              {['All', 'new', 'contacted', 'scheduled', 'joined'].map((status) => (
                <button
                  key={status}
                  id={`crm-filter-${status}`}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-all ${
                    filterStatus === status
                      ? 'bg-orange-500/10 border-orange-500 text-orange-400'
                      : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {status === 'All' ? 'All Leads' : status.toUpperCase()}
                </button>
              ))}
            </div>

            {/* CSV Exporter trigger */}
            <button
              onClick={handleExportCSV}
              disabled={leads.length === 0}
              id="crm-btn-export"
              className="px-4 py-2 bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white text-xs font-bold font-mono rounded-lg flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-40"
            >
              <Download className="w-4 h-4 text-emerald-500" />
              <span>Export Roster.CSV</span>
            </button>
          </div>

          {/* Leads Board Grid Layout */}
          {filteredLeads.length === 0 ? (
            <div className="py-12 bg-slate-950/40 border border-slate-850/60 rounded-xl text-center">
              <HelpCircle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
              <p className="text-slate-400 text-sm">No lead records found under status &apos;{filterStatus}&apos;</p>
              <p className="text-slate-500 text-xs mt-1">Submit the contact form above to witness real-time CRM updates!</p>
            </div>
          ) : (
            <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-1">
              {filteredLeads.map((lead) => (
                <div 
                  key={lead.id}
                  id={`crm-row-${lead.id}`}
                  className="p-4 bg-slate-950 border border-slate-850 hover:border-slate-800 rounded-xl transition flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1 text-left max-w-lg">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-white tracking-tight">{lead.fullName}</span>
                      <span className="text-[10px] font-mono font-bold text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded">
                        {lead.id}
                      </span>
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase leading-none border ${
                        lead.status === 'new' ? 'bg-orange-500/10 border-orange-500/20 text-orange-400' :
                        lead.status === 'contacted' ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' :
                        lead.status === 'scheduled' ? 'bg-purple-500/10 border-purple-500/20 text-purple-400' :
                        'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                      }`}>
                        {lead.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-slate-450 mt-1.5 font-sans">
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <Mail className="w-3.5 h-3.5 text-slate-500" />
                        <span className="truncate">{lead.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <PhoneCall className="w-3.5 h-3.5 text-slate-500" />
                        <span>{lead.phone}</span>
                      </div>
                    </div>

                    <p className="text-xs font-medium text-slate-300 mt-2">
                      <strong className="text-orange-500">Service:</strong> {lead.serviceRequired} | <strong className="text-emerald-500">Est. Budget:</strong> {lead.projectBudget}
                    </p>

                    <p className="text-xs text-slate-400 italic line-clamp-1 mt-1 bg-slate-900 p-1.5 rounded border border-slate-850">
                      &ldquo;{lead.message}&rdquo;
                    </p>
                  </div>

                  {/* Actions / Transitions */}
                  <div className="flex items-center gap-2.5 shrink-0 self-start md:self-center">
                    <div className="flex flex-col gap-1 text-left">
                      <span className="text-[9px] font-mono font-bold uppercase text-slate-500">Pipeline State</span>
                      <div className="flex items-center gap-1 bg-slate-900 border border-slate-850 p-1 rounded-lg">
                        <button
                          title="Set New"
                          onClick={() => onUpdateStatus(lead.id, 'new')}
                          className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold font-mono transition ${
                            lead.status === 'new' ? 'bg-orange-500 text-white' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          N
                        </button>
                        <button
                          title="Mark Contacted"
                          onClick={() => onUpdateStatus(lead.id, 'contacted')}
                          className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold font-mono transition ${
                            lead.status === 'contacted' ? 'bg-blue-500 text-white' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          C
                        </button>
                        <button
                          title="Schedule on-site check"
                          onClick={() => onUpdateStatus(lead.id, 'scheduled')}
                          className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold font-mono transition ${
                            lead.status === 'scheduled' ? 'bg-purple-500 text-white' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          S
                        </button>
                        <button
                          title="Contract Signed (Won)"
                          onClick={() => onUpdateStatus(lead.id, 'joined')}
                          className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold font-mono transition ${
                            lead.status === 'joined' ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          W
                        </button>
                      </div>
                    </div>

                    <button
                      id={`crm-delete-btn-${lead.id}`}
                      onClick={() => onDeleteLead(lead.id)}
                      className="p-2 bg-slate-900 hover:bg-red-500/10 text-slate-400 hover:text-red-500 border border-slate-850 hover:border-red-500/20 rounded-lg transition self-end cursor-pointer"
                      title="Expunge Lead"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                </div>
              ))}
            </div>
          )}

          {/* Secure disclaimer */}
          <div className="flex items-center gap-1.5 mt-4 text-[10px] text-slate-500 italic">
            <ShieldCheck className="w-3.5 h-3.5 text-orange-500/60" />
            <span>Encrypted local runtime simulation. Rest assured no data is submitted to marketing agencies or public crawlers.</span>
          </div>

        </div>
      )}
    </div>
  );
}
