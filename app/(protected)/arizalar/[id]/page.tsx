'use client'
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { SmartLinks } from "@/lib/api";
import { FileText, Users, Home, Calendar, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ArizaDetailPage() {
  const params = useParams();
  const router = useRouter();
  const arizaId = params.id as string;

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const arizaData = SmartLinks.getArizaWithDetails(arizaId);
    setData(arizaData);
    setLoading(false);
  }, [arizaId]);

  if (loading) return <div className="p-6 text-center">Yuklanmoqda...</div>;
  if (!data) return <div className="p-6 text-center text-destructive">Ariza topilmadi</div>;

  const { tur, sana, status, izoh, tuman, fuqaro_data, uy_data } = data;

  const statusColor = status === "tasdiqlandi" ? "bg-success/20 text-success" :
                      status === "rad_etildi" ? "bg-destructive/20 text-destructive" :
                      "bg-warning/20 text-warning";

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="page-header flex items-center gap-2">
            <FileText className="h-6 w-6" /> {tur}
          </h1>
          <p className="page-subtitle">{tuman}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border p-6">
          <h2 className="text-lg font-semibold mb-4">📋 Ariza ma'lumotlari</h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Turi</p>
              <p className="font-semibold">{tur}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <Badge className={`mt-1 ${statusColor}`}>
                {status === "tasdiqlandi" ? "✅ Tasdiqlandi" :
                 status === "rad_etildi" ? "❌ Rad etildi" :
                 "⏳ Ko'rilmoqda"}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Sana</p>
              <p className="font-semibold flex items-center gap-2">
                <Calendar className="h-4 w-4" /> {sana}
              </p>
            </div>
            {izoh && (
              <div>
                <p className="text-sm text-muted-foreground">Izoh</p>
                <p className="font-semibold mt-1">{izoh}</p>
              </div>
            )}
          </div>
        </div>

        {fuqaro_data ? (
          <div className="bg-card rounded-xl border p-6">
            <h2 className="text-lg font-semibold mb-4">👤 Fuqaro</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Ism</p>
                <button
                  onClick={() => router.push(`/fuqarolar/${fuqaro_data.id}`)}
                  className="text-primary hover:underline font-semibold"
                >
                  {fuqaro_data.ism}
                </button>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">JSHSHIR</p>
                <p className="font-mono font-semibold">{fuqaro_data.jshshir}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Telefon</p>
                <a href={`tel:${fuqaro_data.telefon}`} className="text-primary hover:underline">
                  {fuqaro_data.telefon}
                </a>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ijtimoiy holat</p>
                <Badge className="mt-1">{fuqaro_data.ijtimoiyHolat}</Badge>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-card rounded-xl border p-6 flex items-center justify-center">
            <p className="text-muted-foreground">Fuqaro ma'lumoti topilmadi</p>
          </div>
        )}
      </div>

      {uy_data && (
        <div className="bg-card rounded-xl border p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Home className="h-5 w-5" /> Bog'langan uy
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Uy nomi</p>
              <button
                onClick={() => router.push(`/uylar/${uy_data.id}`)}
                className="text-primary hover:underline font-semibold"
              >
                {uy_data.nomi}
              </button>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Manzil</p>
              <p className="font-semibold">{uy_data.manzil}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Maydon</p>
              <p className="font-semibold">{uy_data.maydon} m²</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <Badge className={`mt-1 ${
                uy_data.status === "band" ? "bg-success/20 text-success" :
                uy_data.status === "bosh" ? "bg-destructive/20 text-destructive" :
                "bg-warning/20 text-warning"
              }`}>
                {uy_data.status === "band" ? "Band" : uy_data.status === "bosh" ? "Bo'sh" : "Muddat yaqin"}
              </Badge>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
