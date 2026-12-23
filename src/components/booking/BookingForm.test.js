import { fireEvent, render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";
import { isClosedDay } from "../../utils/bookingTimes";

const times = ["17:00", "18:00"];

function setup() {
  const submitForm = jest.fn(() => true);
  render(<BookingForm availableTimes={times} dispatch={jest.fn()} submitForm={submitForm} />);
  return submitForm;
}

const reserve = () => fireEvent.click(screen.getByRole("button", { name: "Reserve table" }));

test("explains what is missing and does not submit", () => {
  const submitForm = setup();
  reserve();

  expect(screen.getByText("Choose a date.")).toBeInTheDocument();
  expect(screen.getByLabelText("Date")).toHaveFocus();
  expect(submitForm).not.toHaveBeenCalled();
});

test("submits a complete booking", () => {
  const submitForm = setup();
  const date = "2099-09-22";
  expect(isClosedDay(date)).toBe(false);
  fireEvent.change(screen.getByLabelText("Date"), { target: { value: date } });
  fireEvent.change(screen.getByLabelText("Time"), { target: { value: "18:00" } });
  reserve();

  expect(submitForm).toHaveBeenCalledWith({ date, time: "18:00", guests: "2", occasion: "Just dinner" });
});
