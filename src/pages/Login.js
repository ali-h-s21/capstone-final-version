import { useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validators = {
  email: (value) => {
    if (!value) return "Enter your email address.";
    if (!EMAIL_PATTERN.test(value))
      return "Enter a full email, like name@example.com.";
    return "";
  },
  password: (value) => (value ? "" : "Enter your password."),
};

export default function Login() {
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const check = (name, value) =>
    setErrors((current) => ({
      ...current,
      [name]: validators[name](value.trim()),
    }));

  // Errors appear after leaving a field, then update live while it is being fixed.
  function handleChange({ target: { name, value } }) {
    setValues((current) => ({ ...current, [name]: value }));
    setSubmitted(false);
    if (errors[name]) check(name, value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = {
      email: validators.email(values.email.trim()),
      password: validators.password(values.password),
    };
    setErrors(found);

    const firstInvalid = Object.keys(found).find((name) => found[name]);
    if (firstInvalid) event.currentTarget.elements[firstInvalid].focus();
    setSubmitted(!firstInvalid);
  }

  const field = (name, label, type, autoComplete) => (
    <div className="login-form__field">
      <label htmlFor={`login-${name}`}>{label}</label>
      <input
        id={`login-${name}`}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={values[name]}
        onChange={handleChange}
        onBlur={(event) =>
          event.target.value && check(name, event.target.value)
        }
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
      />
      {errors[name] && (
        <p className="field-error" id={`${name}-error`} role="alert">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <section className="login-page" aria-labelledby="login-title">
      <img className="login-page__image" src="/icons_assets/hero.jpg" alt="" />
      <div className="login-page__panel">
        <div className="page-intro">
          <p className="heading-labale">Welcome back</p>
          <h1 id="login-title">Login</h1>
          <p>This is a demo login. No account is created.</p>
        </div>
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          {field("email", "Email", "email", "email")}
          {field("password", "Password", "password", "current-password")}
          <button className="button button--primary" type="submit">
            Login
          </button>
          {submitted && (
            <p className="login-form__message" role="status">
              Details look good. You’re signed in to the demo.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
