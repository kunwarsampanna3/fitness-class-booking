import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { FitnessClass } from "../types/FitnessClass";
import SpotsBadge from "./SpotsBadge";

interface ClassRowProps {
  fitnessClass: FitnessClass;
  children: ReactNode;
}

export default function ClassRow({ fitnessClass, children }: ClassRowProps) {
  return (
    <li className="list-group-item">
      <div className="row align-items-center g-2">
        <div className="col-12 col-md">
          <h2 className="h4 mb-0">
            <Link to={`/classes/${fitnessClass.id}`}>{fitnessClass.name}</Link>
          </h2>
          <p className="mb-0">
            {fitnessClass.day} {fitnessClass.startTime}, {fitnessClass.instructor}
          </p>
        </div>
        <div className="col-12 col-md-auto">
          <SpotsBadge fitnessClass={fitnessClass} />
        </div>
        <div className="col-12 col-md-auto d-flex gap-2">{children}</div>
      </div>
    </li>
  );
}
