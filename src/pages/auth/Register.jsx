import { useState } from "react";
import { Link } from "react-router-dom";
import AuthCard from "../../components/ui/authCard/AuthCard";
import FormField from "../../components/ui/formField/FormField";
import Button from "../../components/ui/button/Button";
import { useAuth } from "../../context/authContext/AuthContext";

export default function Register() {
  const { register, isLoading, error } = useAuth();
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState({});

  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
    setFieldErrors({ ...fieldErrors, [event.target.name]: "" });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const errors = {};
    if (!values.name.trim()) errors.name = "Name is required";
    if (!values.email.trim()) errors.email = "Email is required";
    if (values.password.length < 6)
      errors.password = "Password must be at least 6 characters";

    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    register(values.name.trim(), values.email.trim(), values.password);
  }

  return (
    <AuthCard
      title="Create an account"
      onSubmit={handleSubmit}
      error={error}
      footer={
        <>
          Already have an account? <Link to="/login">Log in</Link>
        </>
      }
    >
      <FormField
        name="name"
        label="Full name"
        placeholder="Your full name"
        value={values.name}
        onChange={handleChange}
        error={fieldErrors.name}
      />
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
        placeholder="At least 6 characters"
        value={values.password}
        onChange={handleChange}
        error={fieldErrors.password}
      />
      <Button size="full" type="submit" isLoading={isLoading}>
        {isLoading ? "Creating account..." : "Create account"}
      </Button>
    </AuthCard>
  );
}
