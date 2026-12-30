import { Link } from "react-router-dom";
import { usePageTitle } from "../hooks/usePageTitle";
import EmptyState from "./EmptyState";

export default function ClassNotFound() {
  usePageTitle("Class not found");

  return (
    <EmptyState
      title="We couldn’t find that class"
      message="It may have been removed, or lost when the page was refreshed."
    >
      <Link to="/classes" className="btn btn-primary">
        See all classes
      </Link>
    </EmptyState>
  );
}
