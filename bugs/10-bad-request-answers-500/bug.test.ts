import { expect, it } from "vitest";
import { POST as broken } from "./broken";
import { POST as fixed } from "./fixed";

const send = (body: string) =>
  new Request("https://example.com/api/bookings", { method: "POST", body });

it("broken: a missing email address crashes the route", async () => {
  await expect(broken(send('{"seats":2}'))).rejects.toThrow(TypeError);
});

it("broken: it books minus five seats without a word", async () => {
  const response = await broken(send('{"email":"a@b.co","seats":-5}'));

  expect(await response.json()).toEqual({ message: "Booked -5 seats" });
});

it.each([
  ["not json", /JSON object/],
  ['{"seats":2}', /email/],
  ['{"email":"a@b.co","seats":-5}', /whole number/],
  ['{"email":"a@b.co","seats":"2"}', /whole number/],
  ['{"email":"a@b.co","seats":50}', /8 seats at most/],
])("fixed: %s gets a 400 with a clear message", async (body, message) => {
  const response = await fixed(send(body));

  expect(response.status).toBe(400);
  expect((await response.json()).message).toMatch(message);
});

it("fixed: a good booking works", async () => {
  const response = await fixed(
    send('{"email":" Sara@Example.com ","seats":2}'),
  );

  expect(response.status).toBe(201);
});
