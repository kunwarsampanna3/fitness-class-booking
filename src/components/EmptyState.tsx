import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  message: string;
  children?: ReactNode;
}

export default function EmptyState({ title, message, children }: EmptyStateProps) {
  return (
    <div className="card card-body text-center py-5">
      <p className="h4">{title}</p>
      <p>{message}</p>
      {children && <div>{children}</div>}
    </div>
  );
}
