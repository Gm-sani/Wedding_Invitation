import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="page-state">
      <h1>Page not found</h1>
      <p>This page does not exist. The invitation is just a tap away.</p>
      <Link href="/">Open the invitation</Link>
    </main>
  );
}
