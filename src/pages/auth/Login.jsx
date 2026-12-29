import { Link } from "react-router-dom";
import AuthCard from "../../components/ui/authCard/AuthCard";
import FormField from "../../components/ui/formField/FormField";
import Button from "../../components/ui/button/Button";
import { useAuth } from "../../context/authContext/AuthContext";
import { useState } from "react";

export default function Login() {
  const { login, isLoading, error } = useAuth();
  const [values, setValues] = useState({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
    setFieldErrors({ ...fieldErrors, [event.target.name]: "" });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const errors = {};
    if (!values.email.trim()) errors.email = "Email is required";
    if (!values.password) errors.password = "Password is required";

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    login(values.email.trim(), values.password);
  }

  return (
    <AuthCard
      title="Log in"
      onSubmit={handleSubmit}
      error={error}
      footer={
        <>
          New to Kestrel? <Link to="/register">Create an account</Link>
        </>
      }
    >
      <FormField
        name="email"
        label="Email"
        type="email"
        placeholder="you@example.com"
        value={values.email}
        onChange={handleChange}
        error={fieldErrors.email}
      />
      <FormField
        name="password"
        label="Password"
        type="password"
        placeholder="Your password"
        value={values.password}
        onChange={handleChange}
        error={fieldErrors.password}
      />
      <Button size="full" type="submit" isLoading={isLoading}>
        {isLoading ? "Logging in..." : "Log in"}
      </Button>
    </AuthCard>
  );
}
