import Button from "./Button";

interface ErrorMessageProps {
  title: string;
  message: string;
  onRetry: () => void;
}

export default function ErrorMessage({ title, message, onRetry }: ErrorMessageProps) {
  return (
    <div className="alert alert-danger" role="alert">
      <p className="fw-bold mb-1">{title}</p>
      <p>{message}</p>
      <Button onClick={onRetry}>Try again</Button>
    </div>
  );
}
