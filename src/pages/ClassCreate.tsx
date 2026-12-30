import { useNavigate } from "react-router-dom";
import ClassForm from "../components/ClassForm";
import PageHeader from "../components/PageHeader";
import { useClassMutations } from "../hooks/useClassMutations";
import { useNoticeStore } from "../stores/noticeStore";
import type { ClassDto } from "../types/ClassDto";

export default function ClassCreate() {
  const navigate = useNavigate();
  const { createClass } = useClassMutations();
  const showNotice = useNoticeStore((state) => state.showNotice);

  async function handleCreate(dto: ClassDto) {
    await createClass.mutateAsync(dto);
    showNotice(`${dto.name} added`);
    void navigate("/manage");
  }

  return (
    <section>
      <PageHeader title="Add class" />
      <ClassForm submitLabel="Add class" onSubmit={handleCreate} />
    </section>
  );
}
