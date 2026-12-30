import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { createClassSchema, type ClassFormValues } from "../schemas/classSchema";
import type { ClassDto } from "../types/ClassDto";
import { CATEGORIES, DAYS, LEVELS, type FitnessClass } from "../types/FitnessClass";
import { getErrorMessage } from "../utils/errors";
import Button from "./Button";
import FormField from "./FormField";

interface ClassFormProps {
  fitnessClass?: FitnessClass;
  submitLabel: string;
  onSubmit: (dto: ClassDto) => Promise<void>;
}

const emptyValues: ClassFormValues = {
  name: "",
  instructor: "",
  category: "Yoga",
  level: "Beginner",
  day: "Monday",
  startTime: "",
  duration: "",
  capacity: "",
  description: "",
};

function toFormValues(fitnessClass: FitnessClass): ClassFormValues {
  const { name, instructor, category, level, day, startTime, description } = fitnessClass;
  return {
    name,
    instructor,
    category,
    level,
    day,
    startTime,
    description,
    duration: String(fitnessClass.duration),
    capacity: String(fitnessClass.capacity),
  };
}

export default function ClassForm({ fitnessClass, submitLabel, onSubmit }: ClassFormProps) {
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isValid, isSubmitting },
  } = useForm<ClassFormValues, unknown, ClassDto>({
    resolver: zodResolver(createClassSchema(fitnessClass?.booked)),
    mode: "onTouched",
    defaultValues: fitnessClass ? toFormValues(fitnessClass) : emptyValues,
  });

  async function submit(dto: ClassDto) {
    try {
      await onSubmit(dto);
    } catch (error) {
      setError("root.server", { message: getErrorMessage(error) });
    }
  }

  return (
    <form
      onSubmit={(event) => void handleSubmit(submit)(event)}
      noValidate
      className="card card-body"
    >
      {errors.root?.server && (
        <div className="alert alert-danger" role="alert">
          {errors.root.server.message}
        </div>
      )}
      <div className="row">
        <div className="col-md-6">
          <FormField control={control} name="name" label="Class name" />
        </div>
        <div className="col-md-6">
          <FormField control={control} name="instructor" label="Instructor" />
        </div>
        <div className="col-md-6">
          <FormField control={control} name="category" label="Category" options={CATEGORIES} />
        </div>
        <div className="col-md-6">
          <FormField control={control} name="level" label="Level" options={LEVELS} />
        </div>
        <div className="col-md-6">
          <FormField control={control} name="day" label="Day" options={DAYS} />
        </div>
        <div className="col-md-6">
          <FormField control={control} name="startTime" label="Start time" type="time" />
        </div>
        <div className="col-md-6">
          <FormField
            control={control}
            name="duration"
            label="Duration (minutes)"
            type="number"
          />
        </div>
        <div className="col-md-6">
          <FormField control={control} name="capacity" label="Capacity" type="number" />
        </div>
      </div>
      <FormField control={control} name="description" label="Description" multiline />
      <div className="d-flex flex-wrap align-items-center gap-2">
        <Button type="submit" disabled={!isValid || isSubmitting}>
          {isSubmitting ? "Saving…" : submitLabel}
        </Button>
        <Link to="/manage" className="btn btn-outline-secondary">
          Cancel
        </Link>
        {!isValid && (
          <span className="text-body-secondary">Fill in every field correctly to save.</span>
        )}
      </div>
    </form>
  );
}
