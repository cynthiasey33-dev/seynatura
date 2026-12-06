import { useSyncExternalStore } from "react";
import { z } from "zod";
import type { AppData, JournalEntry, Plant, Settings, Task } from "./types";

const KEY = "seynatura:v1";

export const DEFAULT_SETTINGS: Settings = {
  displayName: "",
  hemisphere: "nord",
  region: "",
  gardenType: "",
  showLunar: false,
};

export const emptyData = (): AppData => ({
  version: 1,
  plants: [],
  journal: [],
  tasks: [],
  settings: { ...DEFAULT_SETTINGS },
});

const SERVER_SNAPSHOT = emptyData();

const plantSchema = z.object({
  id: z.string(),
  name: z.string(),
  species: z.string().default(""),
  variety: z.string().default(""),
  category: z.enum(["interieur", "agrumes", "aromatiques", "rosiers", "autre"]),
  location: z.string().default(""),
  culture: z.enum(["pot", "pleine-terre"]),
  exposure: z.enum(["plein-soleil", "mi-ombre", "ombre", "lumiere-indirecte"]),
  acquiredAt: z.string().default(""),
  notes: z.string().default(""),
  careNotes: z.string().default(""),
  wateringIntervalDays: z.number().int().positive().nullable().default(null),
  lastWateredAt: z.string().nullable().default(null),
  photo: z.string().nullable().default(null),
  createdAt: z.string(),
  updatedAt: z.string(),
});
const journalSchema = z.object({
  id: z.string(),
  date: z.string(),
  title: z.string(),
  notes: z.string().default(""),
  plantId: z.string().nullable().default(null),
  photo: z.string().nullable().default(null),
  createdAt: z.string(),
});
const taskSchema = z.object({
  id: z.string(),
  title: z.string(),
  dueDate: z.string().nullable().default(null),
  done: z.boolean(),
  plantId: z.string().nullable().default(null),
  createdAt: z.string(),
});
const settingsSchema = z.object({
  displayName: z.string().default(""),
  hemisphere: z.enum(["nord", "sud"]).default("nord"),
  region: z.string().default(""),
  gardenType: z.string().default(""),
  showLunar: z.boolean().default(false),
});
export const appDataSchema = z.object({
  version: z.literal(1),
  plants: z.array(plantSchema),
  journal: z.array(journalSchema),
  tasks: z.array(taskSchema),
  settings: settingsSchema,
});

/** Parse an exported JSON string; throws a French message on invalid content. */
export function parseBackup(text: string): AppData {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error("Le fichier n'est pas un JSON valide.");
  }
  const res = appDataSchema.safeParse(raw);
  if (!res.success) throw new Error("Ce fichier ne correspond pas à une sauvegarde Seynatura.");
  return res.data as AppData;
}

let cache: AppData | null = null;
const listeners = new Set<() => void>();

function load(): AppData {
  if (cache) return cache;
  try {
    const txt = window.localStorage.getItem(KEY);
    cache = txt ? parseBackup(txt) : emptyData();
  } catch {
    cache = emptyData();
  }
  return cache;
}

export class StorageFullError extends Error {}

function save(next: AppData) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    throw new StorageFullError(
      "Espace de stockage du navigateur plein. Supprimez des photos ou exportez vos données.",
    );
  }
  cache = next;
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
}

export function useAppData(): AppData {
  return useSyncExternalStore(subscribe, load, () => SERVER_SNAPSHOT);
}

export function useHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

const uid = () => crypto.randomUUID();
const nowIso = () => new Date().toISOString();
export const todayStr = () => toDateStr(new Date());
export function toDateStr(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function update(fn: (d: AppData) => AppData) {
  save(fn(load()));
}

export type PlantInput = Omit<Plant, "id" | "createdAt" | "updatedAt">;
export type JournalInput = Omit<JournalEntry, "id" | "createdAt">;

export const actions = {
  addPlant(p: PlantInput) {
    const t = nowIso();
    const plant: Plant = { ...p, id: uid(), createdAt: t, updatedAt: t };
    update((d) => ({ ...d, plants: [plant, ...d.plants] }));
    return plant;
  },
  updatePlant(id: string, p: Partial<PlantInput>) {
    update((d) => ({
      ...d,
      plants: d.plants.map((x) => (x.id === id ? { ...x, ...p, updatedAt: nowIso() } : x)),
    }));
  },
  deletePlant(id: string) {
    update((d) => ({
      ...d,
      plants: d.plants.filter((x) => x.id !== id),
      journal: d.journal.map((j) => (j.plantId === id ? { ...j, plantId: null } : j)),
      tasks: d.tasks.filter((t) => t.plantId !== id),
    }));
  },
  waterPlant(id: string) {
    actions.updatePlant(id, { lastWateredAt: todayStr() });
  },
  addJournal(e: JournalInput) {
    const entry: JournalEntry = { ...e, id: uid(), createdAt: nowIso() };
    update((d) => ({ ...d, journal: [entry, ...d.journal] }));
  },
  updateJournal(id: string, e: Partial<JournalInput>) {
    update((d) => ({ ...d, journal: d.journal.map((x) => (x.id === id ? { ...x, ...e } : x)) }));
  },
  deleteJournal(id: string) {
    update((d) => ({ ...d, journal: d.journal.filter((x) => x.id !== id) }));
  },
  addTask(title: string, dueDate: string | null, plantId: string | null = null) {
    const task: Task = { id: uid(), title, dueDate, done: false, plantId, createdAt: nowIso() };
    update((d) => ({ ...d, tasks: [...d.tasks, task] }));
  },
  toggleTask(id: string) {
    update((d) => ({ ...d, tasks: d.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) }));
  },
  deleteTask(id: string) {
    update((d) => ({ ...d, tasks: d.tasks.filter((t) => t.id !== id) }));
  },
  updateSettings(s: Partial<Settings>) {
    update((d) => ({ ...d, settings: { ...d.settings, ...s } }));
  },
  replaceAll(data: AppData) {
    save(data);
  },
  reset() {
    save(emptyData());
  },
};

export function exportJson(): string {
  return JSON.stringify(load(), null, 2);
}

/** Run a write; returns false and reports a French message when it fails. */
export function safeWrite(fn: () => void, onError: (msg: string) => void): boolean {
  try {
    fn();
    return true;
  } catch (e) {
    onError(e instanceof Error ? e.message : "Enregistrement impossible.");
    return false;
  }
}