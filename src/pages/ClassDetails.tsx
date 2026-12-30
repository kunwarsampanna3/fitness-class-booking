import { Link, useParams } from "react-router-dom";
import BookingPanel from "../components/BookingPanel";
import ClassImage from "../components/ClassImage";
import ClassNotFound from "../components/ClassNotFound";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import SaveButton from "../components/SaveButton";
import SpotsBadge from "../components/SpotsBadge";
import { useClass } from "../hooks/useClass";

export default function ClassDetails() {
  const { id = "" } = useParams();
  const { fitnessClass, loading, error, refetch } = useClass(id);

  if (loading) {
    return <LoadingSpinner label="Loading class…" />;
  }

  if (error) {
    return (
      <ErrorMessage
        title="We couldn’t load this class"
        message={error.message}
        onRetry={() => void refetch()}
      />
    );
  }

  if (!fitnessClass) {
    return <ClassNotFound />;
  }

  const facts = [
    { label: "When", value: `${fitnessClass.day}, ${fitnessClass.startTime}` },
    { label: "Duration", value: `${fitnessClass.duration} minutes` },
    { label: "Instructor", value: fitnessClass.instructor },
    { label: "Category", value: fitnessClass.category },
    { label: "Level", value: fitnessClass.level },
    { label: "Booked", value: `${fitnessClass.booked} of ${fitnessClass.capacity}` },
  ];

  return (
    <article>
      <p>
        <Link to="/classes">Back to classes</Link>
      </p>
      <PageHeader title={fitnessClass.name} intro={fitnessClass.description}>
        <div className="d-flex align-items-center gap-3">
          <SpotsBadge fitnessClass={fitnessClass} />
          <SaveButton fitnessClass={fitnessClass} />
        </div>
      </PageHeader>
      <div className="row g-4">
        <div className="col-lg-7">
          <ClassImage category={fitnessClass.category} className="detail-image" />
        </div>
        <div className="col-lg-5">
          <div className="card card-body mb-4">
            <dl className="row g-3 mb-0">
              {facts.map((fact) => (
                <div key={fact.label} className="col-6">
                  <dt className="fw-normal text-body-secondary">{fact.label}</dt>
                  <dd className="fw-semibold mb-0">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <BookingPanel fitnessClass={fitnessClass} />
        </div>
      </div>
    </article>
  );
}
