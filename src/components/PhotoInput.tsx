import { useId, useState } from "react";
import { ImagePlus, X } from "lucide-react";
import { fileToDataUrl } from "@/lib/image";
import { Button } from "@/components/ui/button";

export function PhotoInput({ value, onChange }: { value: string | null; onChange: (v: string | null) => void }) {
  const id = useId();
  const [error, setError] = useState<string | null>(null);
  return (
    <div className="flex flex-col gap-2 text-sm">
      <span className="font-medium">Photo (facultative)</span>
      {value ? (
        <div className="relative w-fit">
          <img src={value} alt="Aperçu de la photo" className="h-32 w-32 rounded-lg object-cover" />
          <Button type="button" size="icon" variant="secondary" className="absolute -right-2 -top-2 size-7 rounded-full" onClick={() => onChange(null)} aria-label="Retirer la photo">
            <X />
          </Button>
        </div>
      ) : (
        <label htmlFor={id} className="flex h-24 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed text-muted-foreground hover:bg-muted">
          <ImagePlus className="size-5" aria-hidden /> Choisir une image
        </label>
      )}
      <input
        id={id}
        type="file"
        accept="image/*"
        className="sr-only"
        aria-label="Choisir une photo"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (!f) return;
          try {
            setError(null);
            onChange(await fileToDataUrl(f));
          } catch (err) {
            setError(err instanceof Error ? err.message : "Image illisible.");
          }
        }}
      />
      {error && <p role="alert" className="text-xs text-destructive">{error}</p>}
    </div>
  );
}