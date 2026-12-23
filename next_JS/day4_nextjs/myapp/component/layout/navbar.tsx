import Link from "next/link";

export default function navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Student Portal</h2>

      <div className="nav-links">
        <Link href="/home">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/user">User</Link>
      </div>
    </nav>
  );
}