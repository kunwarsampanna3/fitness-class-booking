import { useController, type Control, type FieldValues, type Path } from "react-hook-form";

interface FormFieldProps<TValues extends FieldValues, TOutput> {
  control: Control<TValues, unknown, TOutput>;
  name: Path<TValues>;
  label: string;
  type?: "text" | "email" | "password" | "number" | "time";
  options?: readonly string[];
  multiline?: boolean;
}

export default function FormField<TValues extends FieldValues, TOutput>({
  control,
  name,
  label,
  type = "text",
  options,
  multiline = false,
}: FormFieldProps<TValues, TOutput>) {
  const { field, fieldState } = useController({ control, name });
  const errorMessage = fieldState.error?.message;
  const errorId = `${name}-error`;
  const invalidClass = errorMessage ? "is-invalid" : "";

  const controlProps = {
    ...field,
    id: name,
    "aria-invalid": Boolean(errorMessage),
    "aria-describedby": errorMessage ? errorId : undefined,
  };

  return (
    <div className="mb-3">
      <label htmlFor={name} className="form-label">
        {label}
      </label>
      {options ? (
        <select className={`form-select ${invalidClass}`} {...controlProps}>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : multiline ? (
        <textarea className={`form-control ${invalidClass}`} rows={4} {...controlProps} />
      ) : (
        <input className={`form-control ${invalidClass}`} type={type} {...controlProps} />
      )}
      {errorMessage && (
        <div id={errorId} className="invalid-feedback" role="alert">
          {errorMessage}
        </div>
      )}
    </div>
  );
}
