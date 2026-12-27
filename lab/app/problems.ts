/** Everything that React or the browser complains about, newest last. */
export const problems: string[] = [];

export function note(error: unknown) {
  const text = error instanceof Error ? error.message : String(error);
  // The first sentence says what is wrong. React writes a lot more.
  problems.push(text.split(/\n|\. /)[0]!);
}
