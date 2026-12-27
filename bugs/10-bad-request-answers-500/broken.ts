type Booking = { email: string; seats: number };

const bookings: Booking[] = [];

/** app/api/bookings/route.ts */
export async function POST(request: Request) {
  const { email, seats } = await request.json();
  bookings.push({ email: email.toLowerCase(), seats });

  return Response.json({ message: `Booked ${seats} seats` });
}
