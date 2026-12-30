import { useState } from "react";
import Button from "../components/Button";
import ClassFilters from "../components/ClassFilters";
import ClassGrid from "../components/ClassGrid";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { useClasses } from "../hooks/useClasses";
import { filterClasses, sortByTimetable, type ClassFilterValues } from "../utils/classes";

const emptyFilters: ClassFilterValues = { search: "", category: "", day: "" };

export default function Classes() {
  const { classes, loading, error, refetch } = useClasses();
  const [filters, setFilters] = useState(emptyFilters);

  if (loading) {
    return <LoadingSpinner label="Loading classes…" />;
  }

  if (error) {
    return (
      <ErrorMessage
        title="We couldn’t load the classes"
        message={error.message}
        onRetry={() => void refetch()}
      />
    );
  }

  const results = sortByTimetable(filterClasses(classes, filters));

  return (
    <>
      <PageHeader title="Classes" intro="Pick a class to see the details and book a spot." />
      <ClassFilters filters={filters} onChange={setFilters} />
      <h2 className="h4" aria-live="polite">
        {results.length} {results.length === 1 ? "class" : "classes"}
      </h2>
      {results.length === 0 ? (
        <EmptyState
          title="No classes match"
          message="Try a different search, or clear the filters."
        >
          <Button onClick={() => setFilters(emptyFilters)}>Clear filters</Button>
        </EmptyState>
      ) : (
        <ClassGrid classes={results} />
      )}
    </>
  );
}
