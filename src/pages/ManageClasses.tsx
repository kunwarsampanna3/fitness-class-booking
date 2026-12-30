import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import ClassRow from "../components/ClassRow";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { useClasses } from "../hooks/useClasses";
import { useClassMutations } from "../hooks/useClassMutations";
import { useNoticeStore } from "../stores/noticeStore";
import type { FitnessClass } from "../types/FitnessClass";
import { sortByTimetable } from "../utils/classes";

export default function ManageClasses() {
  const { classes, loading, error, refetch } = useClasses();
  const { deleteClass } = useClassMutations();
  const showNotice = useNoticeStore((state) => state.showNotice);
  const [classToDelete, setClassToDelete] = useState<FitnessClass | null>(null);

  async function handleDelete(fitnessClass: FitnessClass) {
    await deleteClass.mutateAsync(fitnessClass.id);
    showNotice(`${fitnessClass.name} deleted`);
  }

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

  return (
    <>
      <PageHeader title="Manage classes" intro="Changes last until you refresh the page.">
        <Link to="/manage/new" className="btn btn-primary">
          Add class
        </Link>
      </PageHeader>
      {classes.length === 0 ? (
        <EmptyState title="The timetable is empty" message="Add a class to get started." />
      ) : (
        <ul className="list-group">
          {sortByTimetable(classes).map((item) => (
            <ClassRow key={item.id} fitnessClass={item}>
              <Link
                to={`/manage/${item.id}/edit`}
                className="btn btn-outline-secondary"
                aria-label={`Edit ${item.name}`}
              >
                Edit
              </Link>
              <Button
                variant="outline-danger"
                aria-label={`Delete ${item.name}`}
                onClick={() => setClassToDelete(item)}
              >
                Delete
              </Button>
            </ClassRow>
          ))}
        </ul>
      )}
      {classToDelete && (
        <ConfirmDialog
          title={`Delete ${classToDelete.name}?`}
          message="The class and any bookings for it will be removed."
          confirmLabel="Delete class"
          cancelLabel="Keep class"
          onConfirm={() => handleDelete(classToDelete)}
          onClose={() => setClassToDelete(null)}
        />
      )}
    </>
  );
}
