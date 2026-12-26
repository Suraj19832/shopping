import React, { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import useForm from "../hooks/useForm";
import FormField from "./FormField";

const SignIn = () => {
  const { state } = useLocation();
  const { user, signIn } = useAuth();
  const [rejected, setRejected] = useState(false);
  const { fieldProps, handleSubmit } = useForm({ email: "", password: "" });

  // Covers both a successful sign-in and visiting while already signed in.
  if (user) return <Navigate to={state?.from ?? "/profile"} replace />;

  return (
    <div className="page max-w-md">
      <h1 className="mb-6 text-2xl font-bold sm:text-3xl">Sign in</h1>
      {state?.registered && (
        <p role="status" className="mb-4 rounded-md bg-green-50 p-3 text-sm text-green-800">
          Account created. Sign in to continue.
        </p>
      )}
      <form
        noValidate
        onSubmit={handleSubmit(({ email, password }) =>
          setRejected(!signIn(email, password))
        )}
        className="space-y-4"
      >
        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          {...fieldProps("email")}
        />
        <FormField
          label="Password"
          type="password"
          autoComplete="current-password"
          {...fieldProps("password")}
        />
        {rejected && (
          <p role="alert" className="text-sm text-red-600">
            That email and password don't match an account.
          </p>
        )}
        <button type="submit" className="btn-primary w-full py-3">
          Sign In
        </button>
      </form>
      <p className="mt-4 text-sm">
        Don't have an account?{" "}
        <Link to="/signup" state={state} className="font-semibold underline">
          Sign up
        </Link>
      </p>
    </div>
  );
};

export default SignIn;
