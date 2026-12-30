import { Link } from "react-router-dom";
import ClassGrid from "../components/ClassGrid";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import { useClasses } from "../hooks/useClasses";
import { usePageTitle } from "../hooks/usePageTitle";
import { useSavedClassesStore } from "../stores/savedClassesStore";
import { getToday, sortByTimetable } from "../utils/classes";

export default function Home() {
  usePageTitle("Home");
  const { classes, loading, error, refetch } = useClasses();
  const savedIds = useSavedClassesStore((state) => state.savedIds);

  const sortedClasses = sortByTimetable(classes);
  const todaysClasses = sortedClasses.filter((item) => item.day === getToday());
  const savedClasses = sortedClasses.filter((item) => savedIds.includes(item.id));

  return (
    <>
      <section className="hero mb-5">
        <div className="hero-text">
          <h1>Find a class. Save your spot.</h1>
          <p>Yoga, strength, cardio, HIIT and Pilates, on the same timetable every week.</p>
          <Link to="/classes" className="btn btn-primary">
            See all classes
          </Link>
        </div>
        <img
          src={`${import.meta.env.BASE_URL}images/hero.jpg`}
          alt="Woman balancing on a Pilates reformer in a bright studio"
          width={900}
          height={917}
          className="hero-image"
        />
      </section>

      {savedClasses.length > 0 && (
        <section className="mb-5" aria-labelledby="saved-heading">
          <h2 id="saved-heading">Saved classes</h2>
          <ClassGrid classes={savedClasses} />
        </section>
      )}

      <section aria-labelledby="today-heading">
        <h2 id="today-heading">Today’s classes</h2>
        {loading ? (
          <LoadingSpinner label="Loading classes…" />
        ) : error ? (
          <ErrorMessage
            title="We couldn’t load the classes"
            message={error.message}
            onRetry={() => void refetch()}
          />
        ) : todaysClasses.length === 0 ? (
          <EmptyState
            title="No classes today"
            message="The full timetable shows the rest of the week."
          />
        ) : (
          <ClassGrid classes={todaysClasses} />
        )}
      </section>
    </>
  );
}
