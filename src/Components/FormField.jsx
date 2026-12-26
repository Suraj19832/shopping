import React from "react";

const FormField = ({ label, name, error, className = "", ...inputProps }) => (
  <div className={className}>
    <label htmlFor={name} className="mb-1 block text-sm font-semibold">
      {label}
    </label>
    <input
      id={name}
      name={name}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${name}-error` : undefined}
      className="field w-full"
      {...inputProps}
    />
    {error && (
      <p id={`${name}-error`} className="mt-1 text-sm text-red-600">
        {error}
      </p>
    )}
  </div>
);

export default FormField;
