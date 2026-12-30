import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import ClassRow from "../components/ClassRow";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { useBookingMutations } from "../hooks/useBookingMutations";
import { useClasses } from "../hooks/useClasses";
import { useMyBookings } from "../hooks/useMyBookings";
import { useNoticeStore } from "../stores/noticeStore";
import type { FitnessClass } from "../types/FitnessClass";
import { sortByTimetable } from "../utils/classes";

export default function MyBookings() {
  const classesQuery = useClasses();
  const bookingsQuery = useMyBookings();
  const { cancelBooking } = useBookingMutations();
  const showNotice = useNoticeStore((state) => state.showNotice);
  const [classToCancel, setClassToCancel] = useState<FitnessClass | null>(null);

  const { bookings } = bookingsQuery;
  const error = classesQuery.error ?? bookingsQuery.error;

  function handleRetry() {
    void classesQuery.refetch();
    void bookingsQuery.refetch();
  }

  async function handleCancel(fitnessClass: FitnessClass) {
    const booking = bookings.find((item) => item.classId === fitnessClass.id);
    if (booking) {
      await cancelBooking.mutateAsync(booking.id);
      showNotice(`${fitnessClass.name} booking cancelled`);
    }
  }

  if (error) {
    return (
      <ErrorMessage
        title="We couldn’t load your bookings"
        message={error.message}
        onRetry={handleRetry}
      />
    );
  }

  if (classesQuery.loading || bookingsQuery.loading) {
    return <LoadingSpinner label="Loading your bookings…" />;
  }

  const bookedClasses = sortByTimetable(
    classesQuery.classes.filter((item) =>
      bookings.some((booking) => booking.classId === item.id),
    ),
  );

  return (
    <>
      <PageHeader title="My bookings" intro="The classes you have a spot in each week." />
      {bookedClasses.length === 0 ? (
        <EmptyState title="No bookings yet" message="Book a class and it will appear here.">
          <Link to="/classes" className="btn btn-primary">
            See all classes
          </Link>
        </EmptyState>
      ) : (
        <ul className="list-group">
          {bookedClasses.map((item) => (
            <ClassRow key={item.id} fitnessClass={item}>
              <Button
                variant="outline-secondary"
                aria-label={`Cancel booking for ${item.name}`}
                onClick={() => setClassToCancel(item)}
              >
                Cancel booking
              </Button>
            </ClassRow>
          ))}
        </ul>
      )}
      {classToCancel && (
        <ConfirmDialog
          title={`Cancel ${classToCancel.name}?`}
          message="Your spot will be released to someone else."
          confirmLabel="Cancel booking"
          cancelLabel="Keep booking"
          onConfirm={() => handleCancel(classToCancel)}
          onClose={() => setClassToCancel(null)}
        />
      )}
    </>
  );
}
