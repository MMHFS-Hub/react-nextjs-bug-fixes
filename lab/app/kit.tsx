import type { ReactNode } from "react";

export type Side = "broken" | "fixed";

/** A number or a word that shows if an app does what it should. */
export type Fact = { name: string; value: string; isBad: boolean };

export type Stage = {
  /** Answers the requests of the app. Without one, there is no server. */
  server?: (url: string, init?: RequestInit) => Promise<Response>;
  App: (props: { side: Side }) => ReactNode;
  /** Only for bug 7: what the server writes before the browser takes over. */
  onServer?: (page: ReactNode) => string;
  facts: () => Fact[];
};

export const wait = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });

/** A small page around the part with the bug. */
export function Page({
  shop,
  title,
  children,
}: {
  shop: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <>
      <header>
        <b>{shop}</b>
      </header>
      <main>
        <h1>{title}</h1>
        {children}
      </main>
    </>
  );
}
