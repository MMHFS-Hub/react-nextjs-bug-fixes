import { useSyncExternalStore } from "react";

const formatTime = (start: string, timeZone?: string) =>
  new Date(start).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  });

const nothingToWatch = () => () => {};

export function Appointment({ start }: { start: string }) {
  const time = useSyncExternalStore(
    nothingToWatch,
    // In the browser: the visitor's own time.
    () => formatTime(start),
    // On the server and for the first moment in the browser: always the same.
    () => `${formatTime(start, "UTC")} UTC`,
  );

  return <p>Your call starts at {time}</p>;
}
