import { useState } from "react";

function MeetCountdown() {
  const [date, setDate] = useState("");
  const [daysLeft, setDaysLeft] = useState(null);

  const calculateDays = (selectedDate) => {
    const today = new Date();
    const meetDate = new Date(selectedDate);

    const difference = meetDate - today;

    const days = Math.ceil(
      difference / (1000 * 60 * 60 * 24)
    );

    setDaysLeft(days);
  };

  return (
    <div className="bg-white p-5 rounded-lg border shadow-sm">
      <h2 className="text-xl font-semibold mb-4">
        Meet Countdown
      </h2>

      <input
        type="date"
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          calculateDays(e.target.value);
        }}
        className="border rounded-lg p-2 w-full"
      />

      {daysLeft !== null && (
        <p className="mt-4 text-lg">
          {daysLeft} days remaining
        </p>
      )}
    </div>
  );
}

export default MeetCountdown;