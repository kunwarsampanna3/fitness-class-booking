import { useNavigate, useParams } from "react-router-dom";
import ClassForm from "../components/ClassForm";
import ClassNotFound from "../components/ClassNotFound";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import { useClass } from "../hooks/useClass";
import { useClassMutations } from "../hooks/useClassMutations";
import { useNoticeStore } from "../stores/noticeStore";
import type { ClassDto } from "../types/ClassDto";

export default function ClassEdit() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { fitnessClass, loading, error, refetch } = useClass(id);
  const { updateClass } = useClassMutations();
  const showNotice = useNoticeStore((state) => state.showNotice);

  async function handleUpdate(dto: ClassDto) {
    await updateClass.mutateAsync({ id, dto });
    showNotice(`${dto.name} updated`);
    void navigate("/manage");
  }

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

  return (
    <section>
      <PageHeader title={`Edit ${fitnessClass.name}`} />
      <ClassForm
        fitnessClass={fitnessClass}
        submitLabel="Save changes"
        onSubmit={handleUpdate}
      />
    </section>
  );
}
