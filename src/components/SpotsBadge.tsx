import type { FitnessClass } from "../types/FitnessClass";
import { getSpotsLeft } from "../utils/booking";

const LOW_SPOTS = 3;

interface SpotsBadgeProps {
  fitnessClass: FitnessClass;
}

export default function SpotsBadge({ fitnessClass }: SpotsBadgeProps) {
  const spotsLeft = getSpotsLeft(fitnessClass);

  if (spotsLeft === 0) {
    return <span className="badge badge-full">Class full</span>;
  }

  return (
    <span className={`badge ${spotsLeft <= LOW_SPOTS ? "badge-low" : "badge-open"}`}>
      {spotsLeft} {spotsLeft === 1 ? "spot" : "spots"} left
    </span>
  );
}
