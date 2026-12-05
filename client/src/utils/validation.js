const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

export function validateLogin(form) {
  const errors = {};

  if (!emailPattern.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!form.password) {
    errors.password = "Password is required.";
  }

  return errors;
}

export function validateSignup(form) {
  const errors = {};

  const name = form.name.trim();
  const email = form.email.trim();
  const address = form.address.trim();

  if (name.length < 20 || name.length > 60) {
    errors.name = "Name must contain 20–60 characters.";
  }

  if (!emailPattern.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!address) {
    errors.address = "Address is required.";
  } else if (address.length > 400) {
    errors.address = "Address cannot exceed 400 characters.";
  }

  if (!passwordPattern.test(form.password)) {
    errors.password =
      "Use 8–16 characters, at least one uppercase letter and one special character.";
  }

  return errors;
}