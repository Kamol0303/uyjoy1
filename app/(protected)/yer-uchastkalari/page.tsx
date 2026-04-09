'use client'
import { useState } from "react";
import { yerUchastkalari } from "@/services/data/mock-data";
import { LandPlot, ArrowRightLeft, Gavel } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { DataManager } from "@/services/DataManager";
import { useAuthStore } from "@/store/authStore";

const statusLabel = { bosh: "Bo'sh", band: "Band", boshqa_tashkilot: "Boshqa tashkilotda", auksionda: "Auksionda", balansdan_chiqarildi: "Balansdan chiqarildi" };
const statusClass = { bosh: "status-band--yashil", band: "status-band--qizil", boshqa_tashkilot: "status-band--sariq", auksionda: "status-band--orange", balansdan_chiqarildi: "status-band--gray" };

const YerUchastkalari = () => {
  const { user } = useAuthStore();
  const [items, setItems] = useState(yerUchastkalari);

  const handleAuksionga = (id: string, nomi: string) => {
    setItems(prev => prev.map(y => y.id === id ? { ...y, status: "auksionda" as any } : y));
    DataManager.logAction("yer_uchastka", "status_ozgarishi", `"${nomi}" auksionga qo'yildi`, user?.ism || "Tizim");
    toast.success(`"${nomi}" auksionga qo'yildi`);
  };

  const handleBalansdan = (id: string, nomi: string) => {
    setItems(prev => prev.map(y => y.id === id ? { ...y, status: "balansdan_chiqarildi" as any } : y));
    DataManager.logAction("yer_uchastka", "status_ozgarishi", `"${nomi}" balansdan chiqarildi`, user?.ism || "Tizim");
    toast.success(`"${nomi}" balansdan chiqarildi`);
  };

  const chiqarilganlar = items.filter(y => y.status === "balansdan_chiqarildi");
  const faollar = items.filter(y => y.status !== "balansdan_chiqarildi");

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="page-header">Yer uchastkalari</h1>
        <p className="page-subtitle">Yer balansini yuritish va boshqarish</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {faollar.map(yer => (
          <div key={yer.id} className="bg-card rounded-xl border p-5 animate-slide-up">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <LandPlot className="h-5 w-5 text-primary" />
              </div>
              <span className={`status-band ${statusClass[yer.status]}`}>{statusLabel[yer.status]}</span>
            </div>
            <h3 className="font-semibold text-foreground mb-1">{yer.nomi}</h3>
            <p className="text-sm text-muted-foreground mb-3">{yer.manzil}</p>
            <div className="text-sm mb-4">
              <span className="text-muted-foreground">Maydon:</span> <span className="font-medium text-foreground">{yer.maydon} m²</span>
            </div>
            <div className="flex gap-2">
              {yer.status === "bosh" && (
                <>
                  <Button size="sm" variant="outline" onClick={() => handleAuksionga(yer.id, yer.nomi)} className="flex-1">
                    <Gavel className="h-3.5 w-3.5 mr-1" />Auksionga
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleBalansdan(yer.id, yer.nomi)} className="flex-1">
                    <ArrowRightLeft className="h-3.5 w-3.5 mr-1" />Balansdan
                  </Button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {chiqarilganlar.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-foreground mb-4">Chiqarilgan obyektlar</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {chiqarilganlar.map(yer => (
              <div key={yer.id} className="bg-card rounded-xl border p-5 opacity-60">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 rounded-lg bg-muted">
                    <LandPlot className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <span className={`status-band ${statusClass[yer.status]}`}>{statusLabel[yer.status]}</span>
                </div>
                <h3 className="font-semibold text-foreground mb-1">{yer.nomi}</h3>
                <p className="text-sm text-muted-foreground mb-3">{yer.manzil}</p>
                <div className="text-sm">
                  <span className="text-muted-foreground">Maydon:</span> <span className="font-medium text-foreground">{yer.maydon} m²</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default YerUchastkalari;
