'use client'
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { SmartLinks } from "@/lib/api";
import { Users, FileText, Home, Phone, ArrowLeft, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function FuqaroDetailPage() {
  const params = useParams();
  const router = useRouter();
  const fuqaroId = params.id as string;

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fuqaroData = SmartLinks.getFuqaroWithDetails(fuqaroId);
    setData(fuqaroData);
    setLoading(false);
  }, [fuqaroId]);

  if (loading) return <div className="p-6 text-center">Yuklanmoqda...</div>;
  if (!data) return <div className="p-6 text-center text-destructive">Fuqaro topilmadi</div>;

  const { ism, jshshir, telefon, ijtimoiyHolat, tuman, uy, arizalar } = data;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="page-header flex items-center gap-2">
              <Users className="h-6 w-6" /> {ism}
            </h1>
            <p className="page-subtitle">{tuman}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border p-6">
          <h2 className="text-lg font-semibold mb-4">👤 Shaxsiy ma'lumotlar</h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">JSHSHIR</p>
              <p className="font-mono font-semibold">{jshshir}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Telefon</p>
              <a href={`tel:${telefon}`} className="text-primary hover:underline font-semibold">{telefon}</a>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Ijtimoiy holat</p>
              <Badge className="mt-1">{ijtimoiyHolat}</Badge>
            </div>
          </div>
        </div>

        {uy ? (
          <div className="bg-card rounded-xl border p-6">
            <h2 className="text-lg font-semibold mb-4">🏠 Turar joy</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Uy nomi</p>
                <button
                  onClick={() => router.push(`/uylar/${uy.id}`)}
                  className="text-primary hover:underline font-semibold"
                >
                  {uy.nomi}
                </button>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Manzil</p>
                <p className="font-semibold">{uy.manzil}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Maydon</p>
                <p className="font-semibold">{uy.maydon} m²</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-card rounded-xl border p-6 flex items-center justify-center">
            <p className="text-muted-foreground">Turar joy tayinlanmagan</p>
          </div>
        )}
      </div>

      <div className="bg-card rounded-xl border p-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <FileText className="h-5 w-5" /> Arizalar ({arizalar.length})
        </h2>
        
        {arizalar.length === 0 ? (
          <p className="text-muted-foreground text-center py-8">Ariza topilmadi</p>
        ) : (
          <div className="space-y-3">
            {arizalar.map(ariza => (
              <div
                key={ariza.id}
                onClick={() => router.push(`/arizalar/${ariza.id}`)}
                className="p-4 rounded-lg bg-muted/50 hover:bg-muted cursor-pointer transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold">{ariza.tur}</p>
                    <p className="text-sm text-muted-foreground mt-1">{ariza.izoh}</p>
                  </div>
                  <Badge className={`${
                    ariza.status === "tasdiqlandi" ? "bg-success/20 text-success" :
                    ariza.status === "rad_etildi" ? "bg-destructive/20 text-destructive" :
                    "bg-warning/20 text-warning"
                  }`}>
                    {ariza.status === "tasdiqlandi" ? "✅" :
                     ariza.status === "rad_etildi" ? "❌" :
                     "⏳"}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-2">{ariza.sana}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
