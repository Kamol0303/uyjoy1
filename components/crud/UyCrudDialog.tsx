// /components/crud/UyCrudDialog.tsx - Fixed Edit Modal

'use client'
import { useState, useEffect, useCallback, useRef } from "react";
import { useAuthStore } from "@/store/authStore";
import { DataManager } from "@/services/DataManager";
import { type Uy, SAMARQAND_TUMANLARI, type SamarqandTuman } from "@/services/data/mock-data";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface UyCrudDialogProps {
  open: boolean;
  onClose: () => void;
  mode: "add" | "edit";
  uy?: Uy;
  onSaved: () => void;
}

export function UyCrudDialog({ open, onClose, mode, uy, onSaved }: UyCrudDialogProps) {
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const firstInputRef = useRef<HTMLInputElement>(null);
  
  // 🧠 2. PREFILL FORM - Initialize with existing data or defaults
  const [form, setForm] = useState<Partial<Uy>>({
    nomi: "",
    tur: "jiloy",
    manzil: "",
    tuman: "Samarqand tumani" as SamarqandTuman,
    egasi: "",
    status: "bosh",
    shartnomaMuddat: "",
    xonalar: 1,
    maydon: 1,
  });

  // 🧠 2. AUTO LOAD DATA - Load existing house data when modal opens
  useEffect(() => {
    if (open) {
      if (mode === "edit" && uy) {
        // Prefill with existing data
        setForm({
          nomi: uy.nomi || "",
          tur: uy.tur || "jiloy",
          manzil: uy.manzil || "",
          tuman: uy.tuman || "Samarqand tumani" as SamarqandTuman,
          egasi: uy.egasi || "",
          status: uy.status || "bosh",
          shartnomaMuddat: uy.shartnomaMuddat || "",
          xonalar: uy.xonalar || 1,
          maydon: uy.maydon || 1,
        });
      } else {
        // Reset for new house
        setForm({
          nomi: "",
          tur: "jiloy",
          manzil: "",
          tuman: "Samarqand tumani" as SamarqandTuman,
          egasi: "",
          status: "bosh",
          shartnomaMuddat: "",
          xonalar: 1,
          maydon: 1,
        });
      }
      setErrors([]);
      
      // 🧾 7. UX - Focus first input
      setTimeout(() => firstInputRef.current?.focus(), 100);
    }
  }, [open, mode, uy]);

  // ✍️ 3. FULL MANUAL EDIT - Handle field changes
  const handleChange = useCallback((field: keyof Uy, value: any) => {
    setForm(prev => ({ ...prev, [field]: value }));
    // Clear errors when user starts typing
    if (errors.length > 0) setErrors([]);
  }, [errors]);

  // 🔢 4. NUMBER SAFETY - Handle number inputs with validation
  const handleNumberChange = useCallback((field: 'xonalar' | 'maydon', value: string) => {
    const numValue = field === 'maydon' ? parseFloat(value) : parseInt(value);
    const validValue = Math.max(1, isNaN(numValue) ? 1 : numValue);
    handleChange(field, validValue);
  }, [handleChange]);

  // ⚠️ 8. VALIDATION - Validate form before save
  const validateForm = useCallback((): boolean => {
    const newErrors: string[] = [];
    
    if (!form.nomi?.trim()) {
      newErrors.push("Uy nomi to'ldirilishi shart");
    }
    if (!form.manzil?.trim()) {
      newErrors.push("Manzil to'ldirilishi shart");
    }
    if (form.xonalar !== undefined && form.xonalar < 1) {
      newErrors.push("Xonalar kamida 1 bo'lishi kerak");
    }
    if (form.maydon !== undefined && form.maydon < 1) {
      newErrors.push("Maydon kamida 1 m² bo'lishi kerak");
    }
    
    setErrors(newErrors);
    return newErrors.length === 0;
  }, [form]);

  // ⚙️ 5. SAVE LOGIC - Save form data
  const handleSave = useCallback(async () => {
    // Validate
    if (!validateForm()) {
      toast.error("Xatolar mavjud, iltimos to'ldiring");
      return;
    }

    setLoading(true);
    try {
      const foydalanuvchi = user?.ism || "Noma'lum";
      
      if (mode === "add") {
        const newUy: Uy = {
          ...form,
          id: Date.now().toString(),
          nomi: form.nomi!,
          tur: form.tur as Uy["tur"],
          manzil: form.manzil!,
          tuman: form.tuman as SamarqandTuman,
          egasi: form.egasi || "",
          status: form.status as Uy["status"],
          shartnomaMuddat: form.shartnomaMuddat || "",
          xonalar: form.xonalar || 1,
          maydon: form.maydon || 1,
        };
        DataManager.addUy(newUy, foydalanuvchi);
        toast.success(`"${form.nomi}" muvaffaqiyatli qo'shildi`);
      } else if (uy) {
        // 🔄 6. LIVE UPDATE UI - Update via DataManager
        DataManager.updateUy(uy.id, form, foydalanuvchi);
        toast.success(`"${form.nomi}" muvaffaqiyatli tahrirlandi`);
      }
      
      // ⚙️ 5. AFTER SAVE - Close modal and refresh list
      onSaved();
      onClose();
    } catch (error) {
      toast.error("Xatolik yuz berdi");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [form, mode, uy, user, onSaved, onClose, validateForm]);

  // 🧾 7. UX - Keyboard shortcuts
  useEffect(() => {
    if (!open) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      // Enter to save
      if (e.key === 'Enter' && !e.shiftKey && (e.target as HTMLElement).tagName !== 'TEXTAREA') {
        e.preventDefault();
        handleSave();
      }
      // Escape to close
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, handleSave, onClose]);

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {mode === "add" ? "🏠 Yangi uy qo'shish" : "✏️ Uyni tahrirlash"}
          </DialogTitle>
        </DialogHeader>

        {/* ⚠️ 8. VALIDATION - Show errors */}
        {errors.length > 0 && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              <ul className="list-disc list-inside space-y-1">
                {errors.map((err, i) => <li key={i}>{err}</li>)}
              </ul>
            </AlertDescription>
          </Alert>
        )}

        {/* Form */}
        <div className="space-y-4">
          {/* Row 1: Nomi & Tur */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="nomi" className="font-semibold">Uy nomi *</Label>
              <Input
                ref={firstInputRef}
                id="nomi"
                value={form.nomi || ""}
                onChange={(e) => handleChange("nomi", e.target.value)}
                placeholder="Masalan: Yangi Hayot"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="tur" className="font-semibold">Tur *</Label>
              <Select value={form.tur} onValueChange={(v) => handleChange("tur", v)}>
                <SelectTrigger id="tur" className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="jiloy">🏠 Jiloy (Turar joy)</SelectItem>
                  <SelectItem value="nejiloy">🏢 Nejiloy (Savdo, xizmat)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Row 2: Manzil & Tuman */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="manzil" className="font-semibold">Manzil *</Label>
              <Input
                id="manzil"
                value={form.manzil || ""}
                onChange={(e) => handleChange("manzil", e.target.value)}
                placeholder="Ko'cha, uy raqami"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="tuman" className="font-semibold">Tuman *</Label>
              <Select value={form.tuman} onValueChange={(v) => handleChange("tuman", v as SamarqandTuman)}>
                <SelectTrigger id="tuman" className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SAMARQAND_TUMANLARI.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Row 3: Status & Xonalar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="status" className="font-semibold">Status *</Label>
              <Select value={form.status} onValueChange={(v) => handleChange("status", v)}>
                <SelectTrigger id="status" className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bosh">🟢 Bo'sh</SelectItem>
                  <SelectItem value="band">🔴 Band</SelectItem>
                  <SelectItem value="muddat_yaqin">🟡 Muddat yaqin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="xonalar" className="font-semibold">Xonalar *</Label>
              <Input
                id="xonalar"
                type="number"
                min="1"
                value={form.xonalar || 1}
                onChange={(e) => handleNumberChange("xonalar", e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          {/* Row 4: Maydon & Egasi */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="maydon" className="font-semibold">Maydon (m²) *</Label>
              <Input
                id="maydon"
                type="number"
                min="1"
                step="0.1"
                value={form.maydon || 1}
                onChange={(e) => handleNumberChange("maydon", e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="egasi" className="font-semibold">Egasi (Ijara qiluvchi)</Label>
              <Input
                id="egasi"
                value={form.egasi || ""}
                onChange={(e) => handleChange("egasi", e.target.value)}
                placeholder="Fuqaro ismi"
                className="mt-1"
              />
            </div>
          </div>

          {/* Row 5: Shartnoma muddati */}
          <div>
            <Label htmlFor="shartnomaMuddat" className="font-semibold">Shartnoma muddati</Label>
            <Input
              id="shartnomaMuddat"
              type="date"
              value={form.shartnomaMuddat || ""}
              onChange={(e) => handleChange("shartnomaMuddat", e.target.value)}
              className="mt-1"
            />
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Bekor qilish
          </Button>
          <Button onClick={handleSave} disabled={loading} className="gap-2">
            {loading ? "Saqlanmoqda..." : mode === "add" ? "✅ Qo'shish" : "💾 Saqlash"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
