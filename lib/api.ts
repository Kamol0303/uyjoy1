// /lib/api.ts - API Service Layer with Real-time Updates

import { DataManager } from "@/services/DataManager";
import { wsService } from "@/lib/websocket";
import type { Uy, Fuqaro, Ariza, Shartnoma } from "@/services/data/mock-data";

// Event emitter for real-time updates
class EventEmitter {
  private listeners: Record<string, Set<Function>> = {};

  on(event: string, callback: Function) {
    if (!this.listeners[event]) this.listeners[event] = new Set();
    this.listeners[event].add(callback);
    return () => this.listeners[event].delete(callback);
  }

  emit(event: string, data?: any) {
    this.listeners[event]?.forEach(cb => cb(data));
    // Also emit via WebSocket for real-time updates
    wsService.emit(event, data);
  }
}

export const apiEvents = new EventEmitter();

// ─── UYLAR API ────────────────────────────────────────────────────────────
export const UylarAPI = {
  getAll: () => DataManager.getUylar(),
  
  getById: (id: string) => DataManager.getUylar().find(u => u.id === id),
  
  create: async (data: Omit<Uy, "id">, user: string) => {
    const newUy: Uy = { ...data, id: Date.now().toString() };
    DataManager.addUy(newUy, user);
    apiEvents.emit("uy:created", newUy);
    return newUy;
  },
  
  update: async (id: string, data: Partial<Uy>, user: string) => {
    DataManager.updateUy(id, data, user);
    const updated = DataManager.getUylar().find(u => u.id === id);
    apiEvents.emit("uy:updated", updated);
    return updated;
  },
  
  delete: async (id: string, user: string) => {
    DataManager.deleteUy(id, user);
    apiEvents.emit("uy:deleted", id);
  },

  // Smart queries
  getByTuman: (tuman: string) => DataManager.getUylar().filter(u => u.tuman === tuman),
  getByStatus: (status: string) => DataManager.getUylar().filter(u => u.status === status),
  getByOwner: (egasi: string) => DataManager.getUylar().filter(u => u.egasi === egasi),
};

// ─── FUQAROLAR API ────────────────────────────────────────────────────────
export const FuqaroAPI = {
  getAll: () => DataManager.getFuqarolar(),
  
  getById: (id: string) => DataManager.getFuqarolar().find(f => f.id === id),
  
  create: async (data: Omit<Fuqaro, "id">, user: string) => {
    const newF: Fuqaro = { ...data, id: Date.now().toString() };
    DataManager.addFuqaro(newF, user);
    apiEvents.emit("fuqaro:created", newF);
    return newF;
  },
  
  update: async (id: string, data: Partial<Fuqaro>, user: string) => {
    DataManager.updateFuqaro(id, data, user);
    const updated = DataManager.getFuqarolar().find(f => f.id === id);
    apiEvents.emit("fuqaro:updated", updated);
    return updated;
  },
  
  delete: async (id: string, user: string) => {
    DataManager.deleteFuqaro(id, user);
    apiEvents.emit("fuqaro:deleted", id);
  },

  // Smart queries
  getByTuman: (tuman: string) => DataManager.getFuqarolar().filter(f => f.tuman === tuman),
  getByHouse: (uyId: string) => DataManager.getFuqarolar().filter(f => f.uyId === uyId),
  getWithApplications: () => DataManager.getFuqarolar().filter(f => f.arizalarSoni > 0),
};

// ─── ARIZALAR API ─────────────────────────────────────────────────────────
export const ArizalarAPI = {
  getAll: () => DataManager.getArizalar(),
  
  getById: (id: string) => DataManager.getArizalar().find(a => a.id === id),
  
  create: async (data: Omit<Ariza, "id">, user: string) => {
    const newA: Ariza = { ...data, id: Date.now().toString() };
    DataManager.addAriza(newA, user);
    apiEvents.emit("ariza:created", newA);
    return newA;
  },
  
  update: async (id: string, data: Partial<Ariza>, user: string) => {
    DataManager.updateAriza(id, data, user);
    const updated = DataManager.getArizalar().find(a => a.id === id);
    apiEvents.emit("ariza:updated", updated);
    return updated;
  },
  
  delete: async (id: string, user: string) => {
    DataManager.deleteAriza(id, user);
    apiEvents.emit("ariza:deleted", id);
  },

  // Smart queries
  getByFuqaro: (fuqaroId: string) => DataManager.getArizalar().filter(a => a.fuqaroId === fuqaroId),
  getByStatus: (status: string) => DataManager.getArizalar().filter(a => a.status === status),
  getByTuman: (tuman: string) => DataManager.getArizalar().filter(a => a.tuman === tuman),
  getPending: () => DataManager.getArizalar().filter(a => a.status === "korib_chiqilmoqda"),
};

// ─── SMART LINKING ────────────────────────────────────────────────────────
export const SmartLinks = {
  // Get fuqaro with all related data
  getFuqaroWithDetails: (fuqaroId: string) => {
    const fuqaro = FuqaroAPI.getById(fuqaroId);
    if (!fuqaro) return null;
    
    return {
      ...fuqaro,
      uy: fuqaro.uyId ? UylarAPI.getById(fuqaro.uyId) : null,
      arizalar: ArizalarAPI.getByFuqaro(fuqaroId),
    };
  },

  // Get uy with all related data
  getUyWithDetails: (uyId: string) => {
    const uy = UylarAPI.getById(uyId);
    if (!uy) return null;
    
    return {
      ...uy,
      egasi_data: uy.egasi ? FuqaroAPI.getAll().find(f => f.ism === uy.egasi) : null,
      residents: FuqaroAPI.getByHouse(uyId),
    };
  },

  // Get ariza with all related data
  getArizaWithDetails: (arizaId: string) => {
    const ariza = ArizalarAPI.getById(arizaId);
    if (!ariza) return null;
    
    const fuqaro = FuqaroAPI.getById(ariza.fuqaroId);
    
    return {
      ...ariza,
      fuqaro_data: fuqaro,
      uy_data: fuqaro?.uyId ? UylarAPI.getById(fuqaro.uyId) : null,
    };
  },
};

// ─── VALIDATION ───────────────────────────────────────────────────────────
export const Validators = {
  validateUy: (data: Partial<Uy>): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (!data.nomi?.trim()) errors.push("Uy nomi to'ldirilishi shart");
    if (!data.manzil?.trim()) errors.push("Manzil to'ldirilishi shart");
    if (!data.tuman) errors.push("Tuman tanlanishi shart");
    if (!data.tur) errors.push("Tur tanlanishi shart");
    if (data.xonalar !== undefined && data.xonalar < 1) errors.push("Xonalar kamida 1 bo'lishi kerak");
    if (data.maydon !== undefined && data.maydon < 1) errors.push("Maydon kamida 1 m² bo'lishi kerak");
    
    return { valid: errors.length === 0, errors };
  },

  validateFuqaro: (data: Partial<Fuqaro>): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (!data.ism?.trim()) errors.push("Ism to'ldirilishi shart");
    if (!data.jshshir?.trim()) errors.push("JSHSHIR to'ldirilishi shart");
    if (data.jshshir && data.jshshir.length !== 14) errors.push("JSHSHIR 14 ta raqamdan iborat bo'lishi kerak");
    if (!data.tuman) errors.push("Tuman tanlanishi shart");
    
    return { valid: errors.length === 0, errors };
  },

  validateAriza: (data: Partial<Ariza>): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    if (!data.fuqaroIsm?.trim()) errors.push("Fuqaro ismi to'ldirilishi shart");
    if (!data.tur?.trim()) errors.push("Ariza turi tanlanishi shart");
    if (!data.tuman) errors.push("Tuman tanlanishi shart");
    
    return { valid: errors.length === 0, errors };
  },
};

// ─── SEARCH & FILTER ──────────────────────────────────────────────────────
export const Search = {
  searchUylar: (query: string) => {
    const q = query.toLowerCase();
    return DataManager.getUylar().filter(u =>
      u.nomi.toLowerCase().includes(q) ||
      u.manzil.toLowerCase().includes(q) ||
      u.egasi.toLowerCase().includes(q)
    );
  },

  searchFuqarolar: (query: string) => {
    const q = query.toLowerCase();
    return DataManager.getFuqarolar().filter(f =>
      f.ism.toLowerCase().includes(q) ||
      f.jshshir.includes(q) ||
      f.telefon.includes(q)
    );
  },

  searchArizalar: (query: string) => {
    const q = query.toLowerCase();
    return DataManager.getArizalar().filter(a =>
      a.fuqaroIsm.toLowerCase().includes(q) ||
      a.tur.toLowerCase().includes(q) ||
      a.izoh.toLowerCase().includes(q)
    );
  },
};
