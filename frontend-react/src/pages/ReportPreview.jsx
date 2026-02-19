import { useState, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function ReportPreview() {
  const navigate = useNavigate();
  const reportRef = useRef(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // 1. GENERATE STABLE REPORT ID
  const reportId = useMemo(() => `RPT-${Math.floor(1000 + Math.random() * 9000)}`, []);

  // 2. RETRIEVE ACTUAL AI DATA FROM SESSION STORAGE
  const results = JSON.parse(sessionStorage.getItem("inspectionResults") || "[]");

  // ================= EXPORT LOGIC =================

  const exportPDF = async () => {
    setExportOpen(false);
    const element = reportRef.current;
    
    // Hardened for images: useCORS and allowTaint ensure previews render in PDF
    const canvas = await html2canvas(element, { 
      scale: 2, 
      backgroundColor: "#ffffff",
      useCORS: true,
      allowTaint: true 
    });
    
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Inspection_Report_${reportId}.pdf`);
  };

  const exportWord = () => {
    setExportOpen(false);
    const content = reportRef.current.innerHTML;
    const header = "<html xmlns:o='urn:schemas-microsoft-com:office:office' "+
            "xmlns:w='urn:schemas-microsoft-com:office:word' "+
            "xmlns='http://www.w3.org/TR/REC-html40'>"+
            "<head><meta charset='utf-8'><style>" +
            "table { border-collapse: collapse; width: 100%; font-family: sans-serif; } " +
            "td, th { border: 1px solid black; padding: 10px; vertical-align: top; } " +
            ".img-frame { width: 180px; height: 180px; object-fit: cover; }" +
            "</style></head><body>";
    const footer = "</body></html>";
    const sourceHTML = header + content + footer;
    
    const blob = new Blob(['\ufeff', sourceHTML], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Inspection_Report_${reportId}.doc`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#0f172a] min-h-screen text-slate-100">

      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-[#111722]">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-blue-500">description</span>
            </div>
            <h1 className="font-bold text-lg text-white">Inspection Report Preview</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                onClick={() => setExportOpen(!exportOpen)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 font-bold flex items-center gap-2"
              >
                Export
                <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>

              {exportOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-[#1a2130] border border-slate-700 rounded-lg shadow-lg overflow-hidden z-50">
                  <button onClick={exportPDF} className="w-full px-4 py-3 text-left text-sm hover:bg-slate-700 flex items-center gap-2">📄 Export as PDF</button>
                  <button onClick={exportWord} className="w-full px-4 py-3 text-left text-sm hover:bg-slate-700 flex items-center gap-2 border-t border-slate-800">📝 Export as MS Word</button>
                </div>
              )}
            </div>

            <button
              disabled={submitting}
              onClick={() => {
                setSubmitting(true);
                setTimeout(() => navigate("/dashboard"), 800);
              }}
              className="px-5 py-2 rounded-lg bg-blue-600 font-bold shadow-lg disabled:opacity-60"
            >
              {submitting ? "Submitting..." : "Submit Report"}
            </button>
          </div>
        </div>
      </header>

      {/* ================= MAIN DOCUMENT ================= */}
      <main className="max-w-[1100px] mx-auto px-6 py-10 space-y-8">
        
        <div ref={reportRef} className="bg-white text-black p-12 rounded-sm shadow-inner overflow-hidden">
          {/* Document Header */}
          <div className="border-b-4 border-black pb-4 mb-6 flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-black uppercase tracking-tight">Infrastructure Audit Report</h2>
              <p className="text-gray-600 mt-1 font-semibold italic">AI-Assisted Guided Structural Analysis</p>
            </div>
            <p className="text-xs text-slate-500 font-mono font-bold">Report ID: #{reportId}</p>
          </div>

          {/* META DATA */}
          <div className="grid grid-cols-4 gap-4 mb-8 bg-gray-50 p-4 border border-gray-200">
            <Meta label="Inspection Date" value={new Date().toLocaleDateString()} />
            <Meta label="Inspector" value="John Doe" />
            <Meta label="Location" value="Detroit Plant A – Section 4B" />
            <Meta label="Report Status" value="Finalized Audit" />
          </div>

          {/* SUMMARY */}
          <div className="mb-8">
            <h3 className="font-bold mb-2 uppercase text-xs tracking-widest text-gray-500">Executive Summary</h3>
            <p className="text-sm leading-relaxed border-l-4 border-blue-500 pl-4">
              Detailed AI-driven analysis was performed on {results.length} captured visual assets. 
              Actual defects detected during the session are cataloged below for remedial action.
            </p>
          </div>

          {/* DYNAMIC DEFECT TABLE */}
          <table className="w-full border-collapse border border-black text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-black px-6 py-3 text-left w-1/3 uppercase font-bold">Visual Evidence</th>
                <th className="border border-black px-6 py-3 text-left w-2/3 uppercase font-bold">Defects Detected</th>
              </tr>
            </thead>
            <tbody>
              {results.length > 0 ? (
                results.map((item, idx) => (
                  <DefectRow 
                    key={idx}
                    id={`#${idx + 101}`} 
                    img={item.preview || item.image_url}
                    defects={item.defects || []} 
                  />
                ))
              ) : (
                <tr>
                  <td colSpan="2" className="border border-black p-10 text-center text-gray-400 italic">
                    No actual inspection data found in current session.
                  </td>
                </tr>
              )}
            </tbody>
          </table>

          {/* SIGNATURE BLOCK FOR PROFESSIONALISM */}
          <div className="mt-16 flex justify-between gap-12">
            <div className="w-1/2 border-t border-black pt-2">
              <p className="text-[10px] font-bold uppercase text-gray-400">Inspector Signature</p>
            </div>
            <div className="w-1/2 border-t border-black pt-2">
              <p className="text-[10px] font-bold uppercase text-gray-400">Quality Manager Approval</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/* ================= HELPERS ================= */

function Meta({ label, value }) {
  return (
    <div>
      <p className="text-[10px] text-gray-400 font-bold uppercase">{label}</p>
      <p className="text-sm font-bold text-black">{value}</p>
    </div>
  );
}

function DefectRow({ id, img, defects }) {
  // Helper to format underscores and capitalization
  const formatText = (text) => text.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());

  return (
    <tr>
      <td className="border border-black p-6 align-middle bg-gray-50/30">
        {/* FIXED IMAGE FRAME */}
        <div className="w-[180px] h-[180px] border-2 border-gray-200 mx-auto overflow-hidden bg-white shadow-sm flex items-center justify-center">
          <img 
            src={img} 
            alt={id} 
            className="w-full h-full object-cover" 
            onError={(e) => { e.target.src = "https://via.placeholder.com/300?text=No+Image"; }}
          />
        </div>
        <p className="text-center font-mono text-[10px] mt-3 text-gray-500 font-bold tracking-tighter">SERIAL: {id}</p>
      </td>
      <td className="border border-black p-8 align-top">
        <h4 className="font-black text-[11px] uppercase mb-4 tracking-widest text-blue-800">Inspection Findings:</h4>
        <ul className="space-y-4">
          {defects.length > 0 ? (
            defects.map((d, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                <div>
                  <span className="font-black uppercase text-xs text-black">{formatText(d.type)}</span>
                  <div className="mt-1 flex gap-2 items-center">
                    <span className={`text-[9px] px-2 py-0.5 rounded font-black uppercase border ${
                      d.severity === 'high' ? 'bg-red-50 text-red-600 border-red-200' : 'bg-yellow-50 text-yellow-600 border-yellow-200'
                    }`}>
                      {d.severity}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-600 mt-2 leading-relaxed">
                    Automated Analysis: Structural integrity audit required. Remediation should follow protocol.
                  </p>
                </div>
              </li>
            ))
          ) : (
            <li className="text-emerald-600 font-bold text-xs italic flex items-center gap-2">
              <span>✓</span> No real-time anomalies detected in this frame.
            </li>
          )}
        </ul>
      </td>
    </tr>
  );
}