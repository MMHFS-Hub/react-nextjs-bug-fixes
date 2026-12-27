export function Appointment({ start }: { start: string }) {
  const time = new Date(start).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return <p>Your call starts at {time}</p>;
}
