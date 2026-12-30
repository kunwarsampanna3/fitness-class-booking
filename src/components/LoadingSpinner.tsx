interface LoadingSpinnerProps {
  label: string;
}

export default function LoadingSpinner({ label }: LoadingSpinnerProps) {
  return (
    <div className="text-center py-5" role="status">
      <span className="spinner-border" aria-hidden="true" />
      <p className="mt-3 mb-0">{label}</p>
    </div>
  );
}
