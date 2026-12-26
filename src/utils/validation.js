const rules = {
  firstName: (v) =>
    /^[\p{L}\s'.-]+$/u.test(v) ? "" : "Enter a first name using letters only",
  lastName: (v) =>
    /^[\p{L}\s'.-]+$/u.test(v) ? "" : "Enter a last name using letters only",
  fullName: (v) => (v ? "" : "Enter your full name"),
  phone: (v) =>
    /^\+?\d{10,13}$/.test(v.replace(/[\s-]/g, ""))
      ? ""
      : "Enter a phone number with at least 10 digits",
  email: (v) =>
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(v)
      ? ""
      : "Enter a valid email address",
  password: (v) =>
    v.length >= 8 ? "" : "Password must be at least 8 characters",
  address: (v) => (v ? "" : "Enter your address"),
  city: (v) => (v ? "" : "Enter your city"),
  pincode: (v) => (/^\d{6}$/.test(v) ? "" : "Enter a 6-digit PIN code"),
};

export function validateField(name, value = "") {
  const rule = rules[name];
  if (!rule) return "";
  return rule(name === "password" ? value : value.trim());
}

// Returns only the fields that failed, so an empty object means "valid".
export function validateFields(values, names) {
  const errors = {};
  names.forEach((name) => {
    const message = validateField(name, values[name]);
    if (message) errors[name] = message;
  });
  return errors;
}
