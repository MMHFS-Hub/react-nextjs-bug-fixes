type Booking = { email: string; seats: number };

const bookings: Booking[] = [];

const MAX_SEATS = 8;

/** Returns the booking, or a message that says what is wrong with it. */
function parseBooking(body: unknown): Booking | string {
  if (typeof body !== "object" || body === null) return "Send a JSON object.";

  const { email, seats } = body as Record<string, unknown>;

  if (typeof email !== "string" || !email.includes("@")) {
    return "email must be an email address.";
  }

  if (!Number.isInteger(seats) || Number(seats) < 1) {
    return "seats must be a whole number from 1.";
  }

  if (Number(seats) > MAX_SEATS) return `Book ${MAX_SEATS} seats at most.`;

  return { email: email.trim().toLowerCase(), seats: Number(seats) };
}

/** app/api/bookings/route.ts */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const booking = parseBooking(body);

  if (typeof booking === "string") {
    return Response.json({ message: booking }, { status: 400 });
  }

  bookings.push(booking);

  return Response.json(
    { message: `Booked ${booking.seats} seats` },
    { status: 201 },
  );
}
