import { Link } from "react-router-dom";
import type { FitnessClass } from "../types/FitnessClass";
import ClassImage from "./ClassImage";
import SaveButton from "./SaveButton";
import SpotsBadge from "./SpotsBadge";

interface ClassCardProps {
  fitnessClass: FitnessClass;
}

export default function ClassCard({ fitnessClass }: ClassCardProps) {
  const { id, name, category, instructor, day, startTime, duration, level } = fitnessClass;

  return (
    <article className="card h-100">
      <ClassImage category={category} className="card-img-top class-image" />
      <div className="card-body d-flex flex-column">
        <p className="mb-0 fw-semibold">{day}</p>
        <p className="class-time">{startTime}</p>
        <h3 className="card-title h4">{name}</h3>
        <p className="card-text mb-1">
          {duration} min with {instructor}
        </p>
        <p className="card-text text-body-secondary">
          {category}, {level.toLowerCase()}
        </p>
        <p>
          <SpotsBadge fitnessClass={fitnessClass} />
        </p>
        <div className="d-flex gap-2 mt-auto">
          <Link
            to={`/classes/${id}`}
            className="btn btn-primary"
            aria-label={`View details for ${name}`}
          >
            View details
          </Link>
          <SaveButton fitnessClass={fitnessClass} />
        </div>
      </div>
    </article>
  );
}
