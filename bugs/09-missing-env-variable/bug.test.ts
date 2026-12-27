import { beforeEach, expect, it, vi } from "vitest";
import { getOrders as broken } from "./broken";
import { getOrders as fixed } from "./fixed";

const request = vi.fn(async () => new Response("[]"));

beforeEach(() => {
  request.mockClear();
  vi.stubGlobal("fetch", request);
});

it("broken: without the variable it asks for undefined/orders", async () => {
  vi.stubEnv("API_URL", undefined);
  await broken();

  expect(request).toHaveBeenCalledWith("undefined/orders");
});

it("fixed: the message names the variable and says where to set it", async () => {
  vi.stubEnv("API_URL", undefined);

  await expect(fixed()).rejects.toThrow(/API_URL is not set.*Vercel/);
  expect(request).not.toHaveBeenCalled();
});

it("fixed: it also finds an address without https", async () => {
  vi.stubEnv("API_URL", "api.example.com");

  await expect(fixed()).rejects.toThrow(/not a full address/);
});

it("fixed: a slash at the end does no harm", async () => {
  vi.stubEnv("API_URL", "https://api.example.com/");
  await fixed();

  expect(request).toHaveBeenCalledWith("https://api.example.com/orders");
});
