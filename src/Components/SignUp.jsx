import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import useForm from "../hooks/useForm";
import FormField from "./FormField";

const SignUp = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { signUp } = useAuth();
  const [failed, setFailed] = useState(false);
  const { fieldProps, handleSubmit } = useForm({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    password: "",
  });

  const createAccount = (values) => {
    if (!signUp(values)) {
      setFailed(true);
      return;
    }
    navigate("/signin", { state: { ...state, registered: true } });
  };

  return (
    <div className="page max-w-md">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">Create an account</h1>
      <form noValidate onSubmit={handleSubmit(createAccount)} className="space-y-4">
        <FormField
          label="First name"
          autoComplete="given-name"
          {...fieldProps("firstName")}
        />
        <FormField
          label="Last name"
          autoComplete="family-name"
          {...fieldProps("lastName")}
        />
        <FormField
          label="Phone"
          type="tel"
          autoComplete="tel"
          {...fieldProps("phone")}
        />
        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          {...fieldProps("email")}
        />
        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          {...fieldProps("password")}
        />
        {failed && (
          <p role="alert" className="text-sm text-red-600">
            Your browser is blocking storage, so the account couldn't be saved.
          </p>
        )}
        <button type="submit" className="btn-primary w-full py-3">
          Continue
        </button>
      </form>
      <p className="mt-4 text-sm">
        Already have an account?{" "}
        <Link to="/signin" state={state} className="font-semibold underline">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default SignUp;
