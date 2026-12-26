import { useState } from "react";
import { validateField, validateFields } from "../utils/validation";

// Fields are checked on blur, re-checked while being corrected, and all
// checked together on submit.
export default function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const setError = (name, message) =>
    setErrors((previous) => ({ ...previous, [name]: message }));

  const fieldProps = (name) => ({
    name,
    value: values[name],
    error: errors[name],
    onChange: (e) => {
      const { value } = e.target;
      setValues((previous) => ({ ...previous, [name]: value }));
      if (errors[name]) setError(name, validateField(name, value));
    },
    onBlur: (e) => {
      if (e.target.value) setError(name, validateField(name, e.target.value));
    },
  });

  const handleSubmit = (onValid) => (event) => {
    event.preventDefault();
    const found = validateFields(values, Object.keys(initialValues));
    setErrors(found);
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid]?.focus();
      return;
    }
    onValid(values);
  };

  return { values, fieldProps, handleSubmit };
}
