import BookingForm from "../components/booking/BookingForm";

function Reservations({ availableTimes, dispatch, submitForm }) {
  return (
    <section className="booking-page" aria-labelledby="booking-title">
      <p className="heading-labale">Little Lemon Chicago</p>
      <h1 id="booking-title">Reserve a table</h1>
      <p>Choose a date, time, and occasion for your next meal with us.</p>
      <BookingForm
        availableTimes={availableTimes}
        dispatch={dispatch}
        submitForm={submitForm}
      />
    </section>
  );
}

export default Reservations;
