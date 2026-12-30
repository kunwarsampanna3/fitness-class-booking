import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Navigate, useLocation } from "react-router-dom";
import Button from "../components/Button";
import FormField from "../components/FormField";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../hooks/useAuth";
import { loginSchema, type LoginFormValues } from "../schemas/loginSchema";
import { DEMO_ACCOUNT } from "../services/authService";
import { getErrorMessage } from "../utils/errors";

export default function Login() {
  const location = useLocation();
  const { isAuthenticated, login } = useAuth();
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isValid, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });

  if (isAuthenticated) {
    const state = location.state as { from?: string } | null;
    return <Navigate to={state?.from ?? "/bookings"} replace />;
  }

  async function submit(values: LoginFormValues) {
    try {
      await login(values);
    } catch (error) {
      setError("root.server", { message: getErrorMessage(error) });
    }
  }

  return (
    <section className="login-page">
      <PageHeader title="Log in" intro="Log in to book classes and manage the timetable." />
      <div className="alert alert-info">
        Demo account: <strong>{DEMO_ACCOUNT.email}</strong>, password{" "}
        <strong>{DEMO_ACCOUNT.password}</strong>. Don’t enter a real password.
      </div>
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
        <FormField control={control} name="email" label="Email" type="email" />
        <FormField control={control} name="password" label="Password" type="password" />
        <Button type="submit" disabled={!isValid || isSubmitting}>
          {isSubmitting ? "Logging in…" : "Log in"}
        </Button>
      </form>
    </section>
  );
}
