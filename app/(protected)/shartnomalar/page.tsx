'use client'
import { useState } from "react";
import { shartnomalar } from "@/services/data/mock-data";
import { ShieldCheck, Calendar, Search, User, Home, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";

const statusLabel: Record<string, string> = {
  faol: "Faol",
  muddat_yaqin: "Muddat yaqin",
  tugagan: "Tugagan",
};
const statusClass: Record<string, string> = {
  faol: "status-band--yashil",
  muddat_yaqin: "status-band--sariq",
  tugagan: "status-band--qizil",
};

const Shartnomalar = () => {
  const [qidiruv, setQidiruv] = useState("");
  const [statusFilter, setStatusFilter] = useState("barchasi");

  const filtered = shartnomalar.filter(s => {
    const matchSearch =
      s.fuqaroIsm.toLowerCase().includes(qidiruv.toLowerCase()) ||
      s.uyNomi.toLowerCase().includes(qidiruv.toLowerCase());
    const matchStatus = statusFilter === "barchasi" || s.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const faol       = shartnomalar.filter(s => s.status === "faol").length;
  const muddatYaqin = shartnomalar.filter(s => s.status === "muddat_yaqin").length;
  const tugagan    = shartnomalar.filter(s => s.status === "tugagan").length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-header">Shartnomalar</h1>
          <p className="page-subtitle">Ijara shartnomalari va muddat nazorati</p>
        </div>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Jami",         value: shartnomalar.length, color: "text-foreground",   bg: "bg-muted/50"         },
          { label: "Faol",         value: faol,                color: "text-success",       bg: "bg-success/10"       },
          { label: "Muddat yaqin", value: muddatYaqin,         color: "text-warning",       bg: "bg-warning/10"       },
          { label: "Tugagan",      value: tugagan,             color: "text-destructive",   bg: "bg-destructive/10"   },
        ].map(k => (
          <div key={k.label} className={`rounded-xl border p-4 text-center ${k.bg}`}>
            <p className={`text-3xl font-bold ${k.color}`}>{k.value}</p>
            <p className="text-sm text-muted-foreground mt-1">{k.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Fuqaro yoki uy nomi bo'yicha qidirish..."
            value={qidiruv}
            onChange={e => setQidiruv(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-1 bg-muted rounded-lg p-1">
          {["barchasi", "faol", "muddat_yaqin", "tugagan"].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${statusFilter === s ? "bg-card text-foreground shadow-sm font-medium" : "text-muted-foreground"}`}
            >
              {s === "barchasi" ? "Barchasi" : statusLabel[s]}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.map(s => (
          <div key={s.id} className="bg-card rounded-xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-primary/10 shrink-0">
                <ShieldCheck className="h-5 w-5 text-primary" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <User className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="font-semibold text-foreground">{s.fuqaroIsm}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Home className="h-3.5 w-3.5" />
                  <span>{s.uyNomi} — {s.tuman}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{s.boshlanish} → {s.tugash}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>{s.summa.toLocaleString()} so'm / oy</span>
                </div>
              </div>
            </div>
            <span className={`status-band ${statusClass[s.status]} self-start sm:self-center`}>
              {statusLabel[s.status]}
            </span>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <ShieldCheck className="h-12 w-12 mx-auto mb-3 opacity-20" />
            <p>Shartnoma topilmadi</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shartnomalar;
