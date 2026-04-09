'use client'
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { SmartLinks } from "@/lib/api";
import { Home, Users, Calendar, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function UyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const uyId = params.id as string;

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const uyData = SmartLinks.getUyWithDetails(uyId);
    setData(uyData);
    setLoading(false);
  }, [uyId]);

  if (loading) return <div className="p-6 text-center">Yuklanmoqda...</div>;
  if (!data) return <div className="p-6 text-center text-destructive">Uy topilmadi</div>;

  const { nomi, manzil, tuman, tur, status, maydon, xonalar, egasi_data, residents, shartnomaMuddat } = data;

  const statusColor = status === "band" ? "bg-success/20 text-success" :
                      status === "bosh" ? "bg-destructive/20 text-destructive" :
                      "bg-warning/20 text-warning";

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="page-header flex items-center gap-2">
            <Home className="h-6 w-6" /> {nomi}
          </h1>
          <p className="page-subtitle">{manzil}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border p-6">
          <h2 className="text-lg font-semibold mb-4">🏠 Uy ma'lumotlari</h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Tur</p>
              <p className="font-semibold">{tur === "jiloy" ? "Jiloy (Turar joy)" : "Nejiloy (Savdo)"}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <Badge className={`mt-1 ${statusColor}`}>
                {status === "band" ? "🔴 Band" : status === "bosh" ? "🟢 Bo'sh" : "🟡 Muddat yaqin"}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Maydon</p>
              <p className="font-semibold">{maydon} m²</p>
            </div>
            {xonalar > 0 && (
              <div>
                <p className="text-sm text-muted-foreground">Xonalar</p>
                <p className="font-semibold">{xonalar} ta</p>
              </div>
            )}
            {shartnomaMuddat && (
              <div>
                <p className="text-sm text-muted-foreground">Shartnoma muddati</p>
                <p className="font-semibold flex items-center gap-2">
                  <Calendar className="h-4 w-4" /> {shartnomaMuddat}
                </p>
              </div>
            )}
          </div>
        </div>

        {egasi_data ? (
          <div className="bg-card rounded-xl border p-6">
            <h2 className="text-lg font-semibold mb-4">👤 Egasi</h2>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Ism</p>
                <button
                  onClick={() => router.push(`/fuqarolar/${egasi_data.id}`)}
                  className="text-primary hover:underline font-semibold"
                >
                  {egasi_data.ism}
                </button>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Telefon</p>
                <a href={`tel:${egasi_data.telefon}`} className="text-primary hover:underline">
                  {egasi_data.telefon}
                </a>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ijtimoiy holat</p>
                <Badge className="mt-1">{egasi_data.ijtimoiyHolat}</Badge>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-card rounded-xl border p-6 flex items-center justify-center">
            <p className="text-muted-foreground">Egasi tayinlanmagan</p>
          </div>
        )}
      </div>

      {residents.length > 0 && (
        <div className="bg-card rounded-xl border p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Users className="h-5 w-5" /> Yashovchilar ({residents.length})
          </h2>
          <div className="space-y-2">
            {residents.map(resident => (
              <button
                key={resident.id}
                onClick={() => router.push(`/fuqarolar/${resident.id}`)}
                className="w-full text-left p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <p className="font-semibold">{resident.ism}</p>
                <p className="text-sm text-muted-foreground">{resident.ijtimoiyHolat}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
