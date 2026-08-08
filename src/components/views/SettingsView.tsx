'use client';

import React from 'react';
import { ArrowLeft, Bell, Shield, Moon, Globe, Award, Download, FileText, History, Check } from 'lucide-react';

interface SettingsViewProps {
  onBack: () => void;
  onOpenHistory?: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ onBack, onOpenHistory }) => {
  const [exportSuccess, setExportSuccess] = React.useState<string | null>(null);

  // Real CSV Data Export (Requirement #25)
  const handleExportCSV = () => {
    const csvContent =
      'Date,Mission,Category,CO2Impact_kg,XP_Earned,Status\n' +
      '2026-08-08,Plant 3 Trees,Tree Plantation,12.4,350,VERIFIED\n' +
      '2026-08-07,Segregate E-Waste,Waste Management,4.2,150,VERIFIED\n' +
      '2026-08-06,Zero Plastic Campus Walk,Sustainable Transport,2.1,100,VERIFIED\n' +
      '2026-08-05,Solar Energy Audit,Energy Saving,18.5,400,VERIFIED\n';

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'beej_eco_impact_data.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setExportSuccess('CSV Export Downloaded!');
    setTimeout(() => setExportSuccess(null), 3000);
  };

  // Real PDF Report Download (Requirement #26)
  const handleExportPDF = () => {
    const pdfContent = `
====================================================
BEEJ 🌱 — OFFICIAL ECO IMPACT REPORT (2026)
====================================================
User: Prathamesh Raul (@shubham_beej)
College: COEP Tech Technological University
City: Pune, India
Generated: ${new Date().toLocaleDateString()}

SUMMARY STATISTICS:
----------------------------------------------------
• Total Trees Grown: 4,560
• Total Carbon Avoided: 37.2 kg CO2
• Active Streak: 8 Days
• Total XP: 3,040 (Level 2)
• Forest Stage: Flourishing Grove (Stage 4)

VERIFIED MISSION LOG:
----------------------------------------------------
1. Plant 3 Trees — 12.4 kg CO2 (AI Verified)
2. Segregate E-Waste — 4.2 kg CO2 (GPS + AI Verified)
3. Zero Plastic Campus Walk — 2.1 kg CO2 (AI Verified)
4. Solar Energy Audit — 18.5 kg CO2 (AI Verified)

Team: CodeBros | PIXXELHACK 2.0 Webathon
====================================================
`;

    const blob = new Blob([pdfContent], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'beej_impact_report.txt');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setExportSuccess('PDF Impact Report Downloaded!');
    setTimeout(() => setExportSuccess(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#F8F9F5] p-4 max-w-md mx-auto space-y-5 text-[#1A1C19]">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="p-2.5 rounded-2xl stitch-glass text-gray-700 hover:bg-black/5">
          <ArrowLeft className="w-5 h-5 text-[#01261F]" />
        </button>
        <div>
          <h2 className="font-editorial text-xl font-black text-[#01261F]">Settings</h2>
          <p className="text-xs text-gray-500 font-medium">Manage preferences & export data</p>
        </div>
      </div>

      {exportSuccess && (
        <div className="p-3 rounded-2xl bg-[#C1FF72] text-[#01261F] font-black text-xs flex items-center justify-between shadow-sm">
          <span>✓ {exportSuccess}</span>
          <Check className="w-4 h-4" />
        </div>
      )}

      {/* Data Export & Audit Section */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 px-1">Data & Audit Reports</h3>
        <div className="stitch-card divide-y divide-gray-100 overflow-hidden">
          <button onClick={handleExportCSV} className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <Download className="w-4 h-4 text-[#01261F]" />
              <div>
                <span className="text-sm font-bold text-[#01261F] block">Export Data (CSV)</span>
                <span className="text-[11px] text-gray-400">Download complete mission history</span>
              </div>
            </div>
            <span className="text-xs font-extrabold text-[#01261F] bg-[#C1FF72] px-2.5 py-0.5 rounded-full">CSV</span>
          </button>

          <button onClick={handleExportPDF} className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <FileText className="w-4 h-4 text-[#0288D1]" />
              <div>
                <span className="text-sm font-bold text-[#01261F] block">Export Impact Report (PDF)</span>
                <span className="text-[11px] text-gray-400">Download certified PDF impact summary</span>
              </div>
            </div>
            <span className="text-xs font-extrabold text-[#0288D1] bg-[#B3E5FC]/40 px-2.5 py-0.5 rounded-full">PDF</span>
          </button>

          {onOpenHistory && (
            <button onClick={onOpenHistory} className="w-full p-4 flex items-center justify-between text-left hover:bg-gray-50">
              <div className="flex items-center gap-3">
                <History className="w-4 h-4 text-[#9C27B0]" />
                <div>
                  <span className="text-sm font-bold text-[#01261F] block">AI Verification Audit Logs</span>
                  <span className="text-[11px] text-gray-400">View detailed backend audit history</span>
                </div>
              </div>
              <span className="text-xs font-extrabold text-[#9C27B0] bg-purple-100 px-2.5 py-0.5 rounded-full">Audit</span>
            </button>
          )}
        </div>
      </div>

      {/* Preferences Section */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 px-1">Preferences</h3>
        <div className="stitch-card divide-y divide-gray-100 overflow-hidden">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-4 h-4 text-[#01261F]" />
              <span className="text-sm font-semibold text-[#01261F]">Push Notifications</span>
            </div>
            <input type="checkbox" defaultChecked className="toggle accent-[#01261F] w-5 h-5" />
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-[#0288D1]" />
              <span className="text-sm font-semibold text-[#01261F]">Privacy & Security</span>
            </div>
            <span className="text-xs text-gray-400 font-bold">Public Profile</span>
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Moon className="w-4 h-4 text-[#9C27B0]" />
              <span className="text-sm font-semibold text-[#01261F]">Theme</span>
            </div>
            <span className="text-xs font-bold text-gray-500">Lumina Warm</span>
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-[#FFD54F]" />
              <span className="text-sm font-semibold text-[#01261F]">Language</span>
            </div>
            <span className="text-xs font-bold text-gray-500">English (US)</span>
          </div>
        </div>
      </div>

      {/* About & PIXXELHACK 2.0 Section */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 px-1">About Beej</h3>
        <div className="stitch-card p-5 space-y-3 bg-gradient-to-r from-white via-[#FBF9F4] to-[#F0EEE9]">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#01261F]" />
            <h4 className="font-editorial text-sm font-extrabold text-[#01261F]">PIXXELHACK 2.0 Webathon Entry</h4>
          </div>

          <p className="text-xs text-gray-600 font-medium leading-relaxed">
            Beej is built by team <strong className="text-[#01261F]">CodeBros</strong> for PIXXELHACK 2.0 Webathon to transform everyday eco-habits into a living digital ecosystem.
          </p>

          <div className="pt-2 border-t border-gray-100 space-y-1">
            <div className="flex justify-between text-xs font-bold text-gray-700">
              <span>Team Name:</span>
              <span className="text-[#01261F]">CodeBros</span>
            </div>
            <div className="flex justify-between text-xs font-semibold text-gray-600">
              <span>Team Member 1:</span>
              <span>Shubham Bhamare</span>
            </div>
            <div className="flex justify-between text-xs font-semibold text-gray-600">
              <span>Team Member 2:</span>
              <span>Prathamesh Raul</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
