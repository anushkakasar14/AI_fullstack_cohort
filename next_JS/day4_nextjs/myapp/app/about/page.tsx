
import Link from "next/link";

export default function About() {
  return (
    <div>
      <h1>About Us</h1>
      <p>Welcome to our student portal.</p>

      <Link href="/about/team">
        Meet Our Team
      </Link>
    </div>
  );
}
