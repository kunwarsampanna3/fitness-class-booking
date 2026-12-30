import type { FitnessClass } from "../types/FitnessClass";
import ClassCard from "./ClassCard";

interface ClassGridProps {
  classes: FitnessClass[];
}

export default function ClassGrid({ classes }: ClassGridProps) {
  return (
    <ul className="row g-3 list-unstyled mb-0">
      {classes.map((item) => (
        <li key={item.id} className="col-12 col-md-6 col-lg-4">
          <ClassCard fitnessClass={item} />
        </li>
      ))}
    </ul>
  );
}
