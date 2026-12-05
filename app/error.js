"use client";

export default function Error({ reset }) {
  return (
    <main className="page-state">
      <h1>Something went wrong</h1>
      <p>Sorry about that. Please try again, or go back to the invitation.</p>
      <button type="button" onClick={() => reset()}>Try again</button>
      <a href="/">Back to the invitation</a>
    </main>
  );
}
