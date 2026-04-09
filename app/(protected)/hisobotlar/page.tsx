'use client'
import { useRef } from 'react';
import { uylar, fuqarolar, SAMARQAND_TUMANLARI } from "@/services/data/mock-data";
import { Download, FileDown, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguageStore } from "@/store/language";
import { exportDashboardPDF } from "@/lib/pdfExport";
import { toast } from "sonner";

const Hisobotlar = () => {
  const { lang } = useLanguageStore();
  const chartRef = useRef<HTMLDivElement>(null);

  const hududlar = SAMARQAND_TUMANLARI.map(tuman => {
    const tumanUylar = uylar.filter(u => u.tuman === tuman);
    const tumanFuqarolar = fuqarolar.filter(f => f.tuman === tuman);
    const bosh = tumanUylar.filter(u => u.status === "bosh").length;
    return { nomi: tuman, uylar: tumanUylar.length, fuqarolar: tumanFuqarolar.length, bosh };
  }).filter(h => h.uylar > 0 || h.fuqarolar > 0);

  const totalHouses = uylar.length;
  const occupiedHouses = uylar.filter(u => u.status === "band").length;
  const vacantHouses = uylar.filter(u => u.status === "bosh").length;
  const expiringSoon = uylar.filter(u => u.status === "muddat_yaqin").length;
  const totalCitizens = fuqarolar.length;
  const totalApplications = 0; // You can add this from DataManager if needed

  const handleExportPDF = async () => {
    try {
      const stats = {
        totalHouses,
        occupiedHouses,
        vacantHouses,
        expiringSoon,
        totalCitizens,
        totalApplications,
      };
      await exportDashboardPDF(stats, lang as 'uz' | 'ru', chartRef.current);
      toast.success("PDF yuklandi");
    } catch (error) {
      console.error('PDF export error:', error);
      toast.error("PDF yuklanmadi");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-header">Hisobotlar</h1>
          <p className="page-subtitle">Samarqand viloyati — tumanlar bo'yicha statistika</p>
        </div>
        <Button variant="outline" onClick={handleExportPDF}>
          <FileDown className="h-4 w-4 mr-2" />PDF yuklash
        </Button>
      </div>

      {/* Statistics Summary */}
      <div ref={chartRef} className="bg-card rounded-xl border p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Umumiy statistika</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-muted/50 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-foreground">{totalHouses}</p>
            <p className="text-sm text-muted-foreground mt-1">Jami uylar</p>
          </div>
          <div className="bg-success/10 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-success">{occupiedHouses}</p>
            <p className="text-sm text-muted-foreground mt-1">Band uylar</p>
          </div>
          <div className="bg-destructive/10 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-destructive">{vacantHouses}</p>
            <p className="text-sm text-muted-foreground mt-1">Bo'sh uylar</p>
          </div>
          <div className="bg-warning/10 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-warning">{totalCitizens}</p>
            <p className="text-sm text-muted-foreground mt-1">Fuqarolar</p>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Tuman</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Uylar soni</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Fuqarolar</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Bo'sh uylar</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Band darajasi</th>
            </tr>
          </thead>
          <tbody>
            {hududlar.map(h => (
              <tr key={h.nomi} className="border-b last:border-b-0 hover:bg-muted/30">
                <td className="p-4 font-medium text-foreground">{h.nomi}</td>
                <td className="p-4 text-foreground">{h.uylar}</td>
                <td className="p-4 text-foreground">{h.fuqarolar}</td>
                <td className="p-4 text-foreground">{h.bosh}</td>
                <td className="p-4">
                  {h.uylar > 0 ? (
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-success rounded-full" style={{ width: `${((h.uylar - h.bosh) / h.uylar * 100)}%` }} />
                      </div>
                      <span className="text-sm text-muted-foreground">{((h.uylar - h.bosh) / h.uylar * 100).toFixed(0)}%</span>
                    </div>
                  ) : (
                    <span className="text-sm text-muted-foreground">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Hisobotlar;
