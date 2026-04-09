'use client'
import { useState } from "react";
import { AlertTriangle, FileText, Clock, CheckCircle, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { DataManager } from "@/services/DataManager";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface Xabar {
  id: string;
  xabar: string;
  tur: "muddat" | "ariza" | "ai";
  sana: string;
  oqilgan: boolean;
  fuqaroId?: string;
  arizaId?: string;
  shartnomаId?: string;
}

const initialXabarnomalar: Xabar[] = [
  { id: "1", xabar: "Xoliqov Sardor (Urgut tumani) — shartnoma muddati tugashiga 36 kun qoldi", tur: "muddat", sana: "2026-04-05", oqilgan: false, fuqaroId: "3" },
  { id: "2", xabar: "Mirzayev Otabek (Bulung'ur tumani) — shartnoma muddati tugashiga 51 kun qoldi", tur: "muddat", sana: "2026-04-05", oqilgan: false, fuqaroId: "7" },
  { id: "3", xabar: "Toshpo'latova Dilnoza (Kattaqo'rg'on) — ijara uzaytirish arizasi tasdiqlandi", tur: "ariza", sana: "2026-04-04", oqilgan: true, fuqaroId: "2", arizaId: "2" },
  { id: "4", xabar: "Usmonova Feruza (Payariq tumani) — ariza rad etildi, hujjatlar to'liq emas", tur: "ariza", sana: "2026-04-03", oqilgan: true, fuqaroId: "6", arizaId: "6" },
  { id: "5", xabar: "AI: Samarqand tumanida 1 ta uyda boshqa shaxs yashayotgani aniqlandi — tekshirish kerak", tur: "ai", sana: "2026-04-03", oqilgan: false },
  { id: "6", xabar: "Karimov Bobur (Nurobod tumani) — uy olish arizasi ko'rib chiqilmoqda", tur: "ariza", sana: "2026-04-02", oqilgan: false, fuqaroId: "9", arizaId: "9" },
  { id: "7", xabar: "AI: Payariq tumanidagi fuqaro ijtimoiy toifaga mos emas — tekshirish tavsiya etiladi", tur: "ai", sana: "2026-04-01", oqilgan: true },
  { id: "8", xabar: "Rahimov Jasur (Samarqand tumani) — uy olish arizasi tasdiqlandi, shartnoma tuzildi", tur: "ariza", sana: "2026-03-30", oqilgan: true, fuqaroId: "1", arizaId: "1" },
];

const iconMap = {
  muddat: { icon: Clock, bg: "bg-warning/10", color: "text-warning" },
  ariza: { icon: FileText, bg: "bg-primary/10", color: "text-primary" },
  ai: { icon: AlertTriangle, bg: "bg-destructive/10", color: "text-destructive" },
};

const Xabarnomalar = () => {
  const { user } = useAuthStore();
  const router = useRouter();
  const [xabarnomalar, setXabarnomalar] = useState<Xabar[]>(initialXabarnomalar);
  const [selectedXabar, setSelectedXabar] = useState<Xabar | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const oqilmaganlar = xabarnomalar.filter(x => !x.oqilgan).length;

  const handleClick = (xabar: Xabar) => {
    setSelectedXabar(xabar);
    setDialogOpen(true);
    
    if (!xabar.oqilgan) {
      setXabarnomalar(prev => prev.map(x => x.id === xabar.id ? { ...x, oqilgan: true } : x));
      DataManager.logAction("xabarnoma", "oqildi", `"${xabar.xabar.substring(0, 50)}..." xabarnomasi o'qildi`, user?.ism || "Tizim");
    }
  };

  const handleNavigate = () => {
    if (!selectedXabar) return;
    
    if (selectedXabar.fuqaroId) {
      router.push(`/fuqarolar/${selectedXabar.fuqaroId}`);
      setDialogOpen(false);
      toast.success("Fuqaro sahifasiga o'tildi");
    } else if (selectedXabar.arizaId) {
      router.push(`/arizalar/${selectedXabar.arizaId}`);
      setDialogOpen(false);
      toast.success("Ariza sahifasiga o'tildi");
    }
  };

  const handleMarkAllRead = () => {
    setXabarnomalar(prev => prev.map(x => ({ ...x, oqilgan: true })));
    DataManager.logAction("xabarnoma", "barchasi_oqildi", "Barcha xabarnomalar o'qilgan deb belgilandi", user?.ism || "Tizim");
    toast.success("Barcha xabarnomalar o'qildi");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-header">Xabarnomalar</h1>
          <p className="page-subtitle">Bildirishnomalar va ogohlantirishlar</p>
        </div>
        <div className="flex gap-2 items-center">
          {oqilmaganlar > 0 && (
            <>
              <span className="status-band status-band--sariq">{oqilmaganlar} ta yangi</span>
              <Button variant="outline" size="sm" onClick={handleMarkAllRead}>
                <CheckCircle className="h-4 w-4 mr-2" />Barchasini o'qilgan
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="space-y-2">
        {xabarnomalar.map(x => {
          const { icon: Icon, bg, color } = iconMap[x.tur];
          return (
            <div
              key={x.id}
              onClick={() => handleClick(x)}
              className={`bg-card rounded-xl border p-4 flex items-start gap-4 transition-all cursor-pointer hover:shadow-md ${!x.oqilgan ? "border-l-4 border-l-primary" : "opacity-70"}`}
            >
              <div className={`p-2 rounded-lg shrink-0 ${bg}`}>
                <Icon className={`h-4 w-4 ${color}`} />
              </div>
              <div className="flex-1">
                <p className={`text-sm ${!x.oqilgan ? "font-medium text-foreground" : "text-muted-foreground"}`}>
                  {x.xabar}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{x.sana}</p>
              </div>
              {x.oqilgan && <CheckCircle className="h-4 w-4 text-success shrink-0 mt-0.5" />}
            </div>
          );
        })}
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedXabar && (() => {
                const { icon: Icon, color } = iconMap[selectedXabar.tur];
                return <Icon className={`h-5 w-5 ${color}`} />;
              })()}
              Xabarnoma tafsilotlari
            </DialogTitle>
          </DialogHeader>
          
          {selectedXabar && (
            <div className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm font-medium text-foreground mb-2">Xabar matni:</p>
                <p className="text-sm text-muted-foreground">{selectedXabar.xabar}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/50 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Sana</p>
                  <p className="text-sm font-medium text-foreground">{selectedXabar.sana}</p>
                </div>
                <div className="bg-muted/50 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground mb-1">Turi</p>
                  <p className="text-sm font-medium text-foreground">
                    {selectedXabar.tur === "muddat" ? "Muddat tugashi" : selectedXabar.tur === "ariza" ? "Ariza" : "AI tavsiya"}
                  </p>
                </div>
              </div>

              {(selectedXabar.fuqaroId || selectedXabar.arizaId) && (
                <div className="flex gap-2">
                  <Button onClick={handleNavigate} className="flex-1">
                    {selectedXabar.fuqaroId ? "Fuqaro sahifasiga o'tish" : "Ariza sahifasiga o'tish"}
                  </Button>
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>
                    Yopish
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Xabarnomalar;
