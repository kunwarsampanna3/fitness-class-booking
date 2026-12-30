import { useSavedClassesStore } from "../stores/savedClassesStore";
import type { FitnessClass } from "../types/FitnessClass";
import Button from "./Button";

interface SaveButtonProps {
  fitnessClass: FitnessClass;
}

export default function SaveButton({ fitnessClass }: SaveButtonProps) {
  const isSaved = useSavedClassesStore((state) => state.savedIds.includes(fitnessClass.id));
  const toggleSaved = useSavedClassesStore((state) => state.toggleSaved);

  return (
    <Button
      variant="outline-secondary"
      aria-label={`${isSaved ? "Unsave" : "Save"} ${fitnessClass.name}`}
      onClick={() => toggleSaved(fitnessClass.id)}
    >
      {isSaved ? "Unsave" : "Save"}
    </Button>
  );
}
