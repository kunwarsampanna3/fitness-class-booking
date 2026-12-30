import type { ReactNode } from "react";
import { usePageTitle } from "../hooks/usePageTitle";

interface PageHeaderProps {
  title: string;
  intro?: string;
  children?: ReactNode;
}

export default function PageHeader({ title, intro, children }: PageHeaderProps) {
  usePageTitle(title);

  return (
    <header className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
      <div>
        <h1>{title}</h1>
        {intro && <p className="mb-0">{intro}</p>}
      </div>
      {children}
    </header>
  );
}
