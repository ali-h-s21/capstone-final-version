import { useState } from "react";
import { isClosedDay, todayValue } from "../../utils/bookingTimes";

const occasions = ["Just dinner", "Birthday", "Anniversary"];
const MAX_GUESTS = 10;

function dateError(date) {
  if (!date) return "Choose a date.";
  if (date < todayValue())
    return "That date has passed. Choose today or later.";
  if (isClosedDay(date)) return "We’re closed on Mondays. Choose another day.";
  return undefined;
}

function validate({ date, time, guests }) {
  const errors = {};
  const count = Number(guests);
  if (dateError(date)) errors.date = dateError(date);
  if (!time) errors.time = "Choose a time.";
  if (!Number.isInteger(count) || count < 1 || count > MAX_GUESTS) {
    errors.guests = `Enter a number from 1 to ${MAX_GUESTS}.`;
  }
  return errors;
}

export default function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [values, setValues] = useState({
    date: "",
    time: "",
    guests: "2",
    occasion: occasions[0],
  });
  const [errors, setErrors] = useState({});
  const [failed, setFailed] = useState(false);
  const hasOpenDate = !dateError(values.date);

  function handleChange({ target: { name, value } }) {
    // Each date has its own time slots, so changing it clears the chosen time.
    setValues((current) => ({
      ...current,
      [name]: value,
      ...(name === "date" && { time: "" }),
    }));
    setErrors((current) => ({
      ...current,
      [name]: name === "date" && value ? dateError(value) : undefined,
    }));
    if (name === "date") dispatch(value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid].focus();
      return;
    }
    setFailed(!submitForm(values));
  }

  const fieldProps = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: handleChange,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  const errorFor = (name) =>
    errors[name] && (
      <p className="field-error" id={`${name}-error`} role="alert">
        {errors[name]}
      </p>
    );

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="booking-form__field">
        <label htmlFor="date">Date</label>
        <input type="date" min={todayValue()} {...fieldProps("date")} />
        <p className="hint">Open Tuesday to Sunday.</p>
        {errorFor("date")}
      </div>
      <div className="booking-form__field">
        <label htmlFor="time">Time</label>
        <select {...fieldProps("time")} disabled={!hasOpenDate}>
          <option value="" disabled>
            {hasOpenDate ? "Select a time" : "Pick a date first"}
          </option>
          {availableTimes.map((time) => (
            <option key={time}>{time}</option>
          ))}
        </select>
        {errorFor("time")}
      </div>
      <div className="booking-form__field">
        <label htmlFor="guests">Number of guests</label>
        <input
          type="number"
          min="1"
          max={MAX_GUESTS}
          {...fieldProps("guests")}
        />
        {errorFor("guests")}
      </div>
      <div className="booking-form__field">
        <label htmlFor="occasion">Occasion</label>
        <select {...fieldProps("occasion")}>
          {occasions.map((occasion) => (
            <option key={occasion}>{occasion}</option>
          ))}
        </select>
      </div>
      {failed && (
        <p className="field-error" role="alert">
          We couldn’t book that table. Please try again.
        </p>
      )}
      <button className="button button--primary" type="submit">
        Reserve table
      </button>
    </form>
  );
}
