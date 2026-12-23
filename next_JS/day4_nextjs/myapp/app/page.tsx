
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Welcome to Student Portal</h1>
      <p>Learn Next.js routing with practical examples.</p>

      <Link href="/about">
        Learn About Us
      </Link>

      <br />

      <Link href="/user">
        View Students
      </Link>
    </div>
  );
}
