import React from "react";

const ErrorMessage = ({ children, onRetry }) => (
  <div role="alert" className="rounded-xl bg-red-50 px-6 py-10 text-center">
    <p className="font-medium text-red-800">{children}</p>
    <button type="button" className="btn-primary mt-4" onClick={onRetry}>
      Try again
    </button>
  </div>
);

export default ErrorMessage;
