import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useBookingMutations } from "../hooks/useBookingMutations";
import { useMyBookings } from "../hooks/useMyBookings";
import { useNoticeStore } from "../stores/noticeStore";
import type { FitnessClass } from "../types/FitnessClass";
import { getBookingError } from "../utils/booking";
import Button from "./Button";
import ErrorMessage from "./ErrorMessage";

interface BookingPanelProps {
  fitnessClass: FitnessClass;
}

export default function BookingPanel({ fitnessClass }: BookingPanelProps) {
  const { pathname } = useLocation();
  const { isAuthenticated } = useAuth();
  const { bookings, loading, error, refetch } = useMyBookings();
  const { createBooking } = useBookingMutations();
  const showNotice = useNoticeStore((state) => state.showNotice);

  if (!isAuthenticated) {
    return (
      <Link to="/login" state={{ from: pathname }} className="btn btn-primary">
        Log in to book
      </Link>
    );
  }

  if (error) {
    return (
      <ErrorMessage
        title="We couldn’t check your bookings"
        message={error.message}
        onRetry={() => void refetch()}
      />
    );
  }

  const bookingError = getBookingError(fitnessClass, bookings);
  if (!loading && !createBooking.isPending && bookingError) {
    return (
      <div className="d-flex flex-wrap align-items-center gap-3">
        <p className="mb-0">{bookingError}</p>
        <Link to="/bookings" className="btn btn-outline-secondary">
          Go to my bookings
        </Link>
      </div>
    );
  }

  return (
    <>
      {createBooking.error && (
        <div className="alert alert-danger" role="alert">
          {createBooking.error.message}
        </div>
      )}
      <Button
        disabled={loading || createBooking.isPending}
        onClick={() =>
          createBooking.mutate(fitnessClass.id, {
            onSuccess: () => showNotice(`${fitnessClass.name} is booked`),
          })
        }
      >
        {createBooking.isPending ? "Booking…" : "Book this class"}
      </Button>
    </>
  );
}
