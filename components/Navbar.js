import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex gap-6">
      <Link href="/" className="font-semibold hover:underline">
        Home
      </Link>
      <Link href="/contacts" className="font-semibold hover:underline">
        Contacts
      </Link>
    </nav>
  );
}
