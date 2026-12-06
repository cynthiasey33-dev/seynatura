export const CATEGORIES = [
  { id: "interieur", label: "Plantes d'intérieur" },
  { id: "agrumes", label: "Agrumes" },
  { id: "aromatiques", label: "Aromatiques" },
  { id: "rosiers", label: "Rosiers" },
  { id: "autre", label: "Autre" },
] as const;
export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const EXPOSURES = [
  { id: "plein-soleil", label: "Plein soleil" },
  { id: "mi-ombre", label: "Mi-ombre" },
  { id: "ombre", label: "Ombre" },
  { id: "lumiere-indirecte", label: "Lumière vive indirecte" },
] as const;
export type ExposureId = (typeof EXPOSURES)[number]["id"];

export type Culture = "pot" | "pleine-terre";

export interface Plant {
  id: string;
  name: string;
  species: string;
  variety: string;
  category: CategoryId;
  location: string;
  culture: Culture;
  exposure: ExposureId;
  acquiredAt: string; // YYYY-MM-DD or ""
  notes: string;
  careNotes: string;
  wateringIntervalDays: number | null;
  lastWateredAt: string | null; // YYYY-MM-DD
  photo: string | null; // data URL
  createdAt: string;
  updatedAt: string;
}

export interface JournalEntry {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  notes: string;
  plantId: string | null;
  photo: string | null;
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  dueDate: string | null;
  done: boolean;
  plantId: string | null;
  createdAt: string;
}

export interface Settings {
  displayName: string;
  hemisphere: "nord" | "sud";
  region: string;
  gardenType: string;
  showLunar: boolean;
}

export interface AppData {
  version: 1;
  plants: Plant[];
  journal: JournalEntry[];
  tasks: Task[];
  settings: Settings;
}

export const categoryLabel = (id: string) => CATEGORIES.find((c) => c.id === id)?.label ?? id;
export const exposureLabel = (id: string) => EXPOSURES.find((c) => c.id === id)?.label ?? id;